-- Feedback on a recording: withdrawing and editing.
--   1. deliver_credit_request: refuses a request that has been withdrawn, so nobody gets
--      an answer after having their credits back.
--   2. cancel_credit_request: remembers when it was the member who withdrew a recording,
--      as it already does for a question.
--   3. credit_feedback_edit (new): a member can change their recording, piece, note and
--      sheet music until Matt has answered.
--   4. credit_request_edit: refuses a recording, which it would otherwise wipe, and waits
--      its turn if Matt is answering at that moment.
-- No tables, columns or existing rows change. 1, 2 and 4 are the live definitions of
-- 2026-12-30 with only those parts added.

CREATE OR REPLACE FUNCTION public.deliver_credit_request(p_id uuid, p_response jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record;
begin
  if not is_owner_caller() then raise exception 'not authorised' using errcode = '42501'; end if;
  select * into r from credit_requests where id = p_id for update;
  if r.id is null then raise exception 'no such request' using errcode = 'P0002'; end if;
  -- They took it back and have their credits again, so there is nothing to answer.
  if r.status = 'cancelled' then raise exception 'this request is closed' using errcode = '22023'; end if;
  if r.status = 'delivered' then return jsonb_build_object('ok', true, 'already', true); end if;

  update credit_ledger set kind = 'spend' where ref_id = p_id and kind = 'hold';
  update credit_requests set status = 'delivered', response = p_response, delivered_at = now() where id = p_id;

  -- Notify the member (owner is the caller here, so the guard's non-owner cap does
  -- not apply). Still non-fatal so a guard change can never block delivery.
  begin
    insert into notifications (email, type, title, body, link_url, metadata)
    values (r.email, 'credit_reply',
            'Matt replied to your ' || r.kind,
            coalesce(left(p_response ->> 'text', 140), 'Open to read it.'),
            '/ask.html?flow=' || r.kind || '&req=' || p_id,
            jsonb_build_object('request_id', p_id, 'kind', r.kind));
  exception when others then null;
  end;

  perform recompute_credits(r.member_key);
  return jsonb_build_object('ok', true);
end; $function$;

CREATE OR REPLACE FUNCTION public.cancel_credit_request(p_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record;
begin
  select * into r from credit_requests where id = p_id for update;
  if r.id is null then raise exception 'no such request' using errcode = 'P0002'; end if;
  if not (is_owner_caller() or r.member_key = current_member_key()) then
    raise exception 'not authorised' using errcode = '42501';
  end if;
  if r.status in ('delivered','cancelled') then return jsonb_build_object('ok', true, 'already', true); end if;

  update credit_ledger set kind = 'refund' where ref_id = p_id and kind = 'hold';
  update credit_requests set status = 'cancelled',
    -- Say who ended it, so the conversation can: they withdrew it, or Matt sent the credits back.
    response = case when kind in ('question', 'feedback') and r.member_key = current_member_key()
      then jsonb_build_object('withdrawn', true, 'at', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'))
      else response end
  where id = p_id;
  perform recompute_credits(r.member_key);
  return jsonb_build_object('ok', true);
end; $function$;

create or replace function public.credit_feedback_edit(p_id uuid, p_piece text, p_note text, p_media jsonb)
 returns jsonb
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
declare r record; v_email text; v_media jsonb;
begin
  v_email := lower(coalesce(nullif(current_setting('request.jwt.claims', true), '')::json ->> 'email', ''));
  if v_email = '' then raise exception 'not authorised' using errcode = '42501'; end if;
  select * into r from credit_requests where id = p_id for update;
  if r.id is null then raise exception 'no such request' using errcode = 'P0002'; end if;
  if lower(r.email) <> v_email then raise exception 'not authorised' using errcode = '42501'; end if;
  if r.kind <> 'feedback' then raise exception 'only a recording is edited here' using errcode = '22023'; end if;
  if r.status = 'cancelled' then raise exception 'this request is closed' using errcode = '22023'; end if;
  if r.status <> 'open' then raise exception 'this has already been answered' using errcode = '22023'; end if;
  if coalesce(btrim(p_piece), '') = '' then raise exception 'say which piece it is' using errcode = '22023'; end if;
  -- One recording, and any sheet music as photos or files.
  select coalesce(jsonb_agg(m), '[]'::jsonb) into v_media
    from jsonb_array_elements(public._ask_sanitize_media(p_media, true)) m where m ->> 'type' in ('mux', 'image', 'file');
  if (select count(*) from jsonb_array_elements(v_media) m where m ->> 'type' = 'mux') <> 1 then
    raise exception 'a recording is needed' using errcode = '22023';
  end if;
  update credit_requests set body = jsonb_build_object('piece', left(btrim(p_piece), 200), 'note', coalesce(btrim(p_note), ''), 'media', v_media,
    'edited', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')) where id = p_id;
  return jsonb_build_object('ok', true);
end; $function$;

revoke all on function public.credit_feedback_edit(uuid, text, text, jsonb) from public, anon;
grant execute on function public.credit_feedback_edit(uuid, text, text, jsonb) to authenticated;

CREATE OR REPLACE FUNCTION public.credit_request_edit(p_id uuid, p_text text, p_media jsonb DEFAULT '[]'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record; v_email text;
begin
  v_email := lower(coalesce(nullif(current_setting('request.jwt.claims', true), '')::json ->> 'email', ''));
  if v_email = '' then raise exception 'not authorised' using errcode='42501'; end if;
  select * into r from credit_requests where id = p_id for update;
  if r.id is null then raise exception 'no such request' using errcode='P0002'; end if;
  if lower(r.email) <> v_email then raise exception 'not authorised' using errcode='42501'; end if;
  -- Saving a recording here would lose the recording; credit_feedback_edit does that.
  if r.kind = 'feedback' then raise exception 'a recording is not edited here' using errcode='22023'; end if;
  if r.status <> 'open' then raise exception 'this question has already been answered' using errcode='22023'; end if;
  p_media := public._ask_sanitize_media(p_media, false);
  if coalesce(btrim(p_text),'') = '' and coalesce(jsonb_array_length(p_media),0) = 0 then
    raise exception 'empty question' using errcode='22023';
  end if;
  update credit_requests set body = jsonb_build_object('text', p_text, 'media', coalesce(p_media,'[]'::jsonb)) where id = p_id;
  return jsonb_build_object('ok', true);
end; $function$;

notify pgrst, 'reload schema';
