-- Applied to the live database 2026-12-30. Feedback on a recording follows the same rules as a private question.
--   1. credit_thread_send: his response, one follow-up within two days, his final answer, closed.
--   2. decline_credit_request: Matt can turn a recording down, optionally saying why. The
--      credits go back and the member is told.
-- No tables, columns or existing rows change.

CREATE OR REPLACE FUNCTION public.credit_thread_send(p_id uuid, p_text text, p_media jsonb DEFAULT '[]'::jsonb, p_as_owner boolean DEFAULT true)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  r         record;
  v_email   text;
  v_owner   boolean;
  v_as_owner boolean;
  v_last    text;
  v_len     int;
  v_name    text;
  v_who     text;
  v_msg     jsonb;
  v_charged boolean := false;
  v_wrote   boolean;
begin
  v_email := lower(coalesce(nullif(current_setting('request.jwt.claims', true), '')::json ->> 'email', ''));
  if v_email = '' then raise exception 'not authorised' using errcode = '42501'; end if;
  select * into r from credit_requests where id = p_id for update;
  if r.id is null then raise exception 'no such request' using errcode = 'P0002'; end if;
  v_owner := is_owner_caller();
  if not (v_owner or lower(r.email) = v_email) then raise exception 'not authorised' using errcode = '42501'; end if;
  if r.status = 'cancelled' then raise exception 'this request is closed' using errcode = '22023'; end if;
  if coalesce(btrim(p_text), '') = '' and coalesce(jsonb_array_length(p_media), 0) = 0 then
    raise exception 'empty message' using errcode = '22023';
  end if;

  -- Only a real owner may act as the owner; otherwise the caller is the member.
  v_as_owner := coalesce(p_as_owner, true) and v_owner;
  p_media := public._ask_sanitize_media(p_media, v_as_owner);
  if coalesce(btrim(p_text), '') = '' and coalesce(jsonb_array_length(p_media), 0) = 0 then raise exception 'empty message' using errcode = '22023'; end if;

  -- A member may only send when it is their turn: after the owner's last message,
  -- and within the follow-up window. The window closes an answered thread a
  -- couple of days after the owner's last reply, so it does not stay open to a
  -- stray reply weeks later; the owner replying again reopens it.
  if not v_as_owner then
    v_len := jsonb_array_length(coalesce(r.messages, '[]'::jsonb));
    v_last := case when v_len > 0 then r.messages -> (v_len - 1) ->> 'from' else null end;
    -- The member may follow up after the owner's last message, or (when there are
    -- no thread messages yet) after a delivery -- which is the owner's first reply,
    -- held in `response` for feedback rather than in `messages`.
    if not (v_last = 'owner' or (v_len = 0 and r.status = 'delivered')) then
      raise exception 'wait for a reply before sending again' using errcode = '22023';
    end if;
    -- Window measured from the owner's last reply: the last thread message, or the
    -- delivery time when none yet. Fail closed if the timestamp is missing.
    if coalesce(case when v_len > 0 then (r.messages -> (v_len - 1) ->> 'at')::timestamptz else r.delivered_at end, 'epoch'::timestamptz) < now() - interval '2 days' then
      raise exception 'this conversation has closed' using errcode = '22023';
    end if;
  end if;

  -- A question or a recording is one request, his answer, one follow-up and his final
  -- answer. Plans keep the rules above.
  if r.kind in ('question', 'feedback') then
    v_len := jsonb_array_length(coalesce(r.messages, '[]'::jsonb));
    v_wrote := exists (select 1 from jsonb_array_elements(coalesce(r.messages, '[]'::jsonb)) m where m ->> 'from' = 'member');
    if v_wrote and (not v_as_owner or r.messages -> (v_len - 1) ->> 'from' = 'owner') then
      raise exception 'this conversation has closed' using errcode = '22023';
    end if;
    if v_as_owner and not v_wrote and r.status = 'delivered'
       and coalesce(case when v_len > 0 then (r.messages -> (v_len - 1) ->> 'at')::timestamptz else r.delivered_at end, 'epoch'::timestamptz) < now() - interval '2 days' then
      raise exception 'this conversation has closed' using errcode = '22023';
    end if;
  end if;

  v_msg := jsonb_build_object(
    'from',  case when v_as_owner then 'owner' else 'member' end,
    'text',  coalesce(p_text, ''),
    'media', coalesce(p_media, '[]'::jsonb),
    'at',    to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'));
  update credit_requests set messages = coalesce(messages, '[]'::jsonb) || v_msg where id = p_id;

  if v_as_owner and r.status in ('open', 'in_progress') then
    update credit_ledger set kind = 'spend' where ref_id = p_id and kind = 'hold';
    update credit_requests set status = 'delivered', delivered_at = now() where id = p_id;
    perform recompute_credits(r.member_key);
    v_charged := true;
  end if;

  begin
    if v_as_owner then
      insert into notifications (email, type, title, body, link_url, metadata)
      values (r.email, 'credit_reply', 'Matt replied to your ' || r.kind,
              coalesce(left(p_text, 140), 'Open to read it.'),
              '/ask.html?flow=' || r.kind || '&req=' || p_id,
              jsonb_build_object('request_id', p_id, 'kind', r.kind));
    else
      select name into v_name from member_identities where email = v_email;
      v_who := coalesce(nullif(btrim(v_name), ''), split_part(v_email, '@', 1));
      insert into notifications (email, type, title, body, link_url, metadata)
      values ('matthew@matthewcawood.com', 'credit_reply', v_who || ' replied to their ' || r.kind,
              coalesce(left(p_text, 140), ''),
              '/ask.html?flow=' || r.kind || '&req=' || p_id,
              jsonb_build_object('request_id', p_id, 'kind', r.kind));
    end if;
  exception when others then null;
  end;

  return jsonb_build_object('ok', true, 'charged', v_charged);
end; $function$;

CREATE OR REPLACE FUNCTION public.decline_credit_request(p_id uuid, p_reason text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r record; v_text text := left(btrim(coalesce(p_reason, '')), 4000);
begin
  if not is_owner_caller() then raise exception 'not authorised' using errcode = '42501'; end if;
  select * into r from credit_requests where id = p_id for update;
  if r.id is null then raise exception 'no such request' using errcode = 'P0002'; end if;
  if r.kind not in ('question', 'feedback') then raise exception 'only a question or a recording can be declined here' using errcode = '22023'; end if;
  if r.status in ('delivered', 'cancelled') then return jsonb_build_object('ok', true, 'already', true); end if;

  update credit_ledger set kind = 'refund' where ref_id = p_id and kind = 'hold';
  update credit_requests set status = 'cancelled',
    response = jsonb_build_object('declined', true, 'text', v_text, 'at', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'))
  where id = p_id;
  perform recompute_credits(r.member_key);

  begin
    insert into notifications (email, type, title, body, link_url, metadata)
    values (r.email, 'credit_reply', case r.kind when 'feedback' then 'Matt couldn’t respond to your recording' else 'Matt couldn’t answer your question' end,
            coalesce(nullif(left(v_text, 140), ''), 'Your ' || r.cost || ' credits have been returned.'),
            '/ask.html?flow=' || r.kind || '&req=' || p_id,
            jsonb_build_object('request_id', p_id, 'kind', r.kind));
  exception when others then null;
  end;
  return jsonb_build_object('ok', true);
end; $function$;

notify pgrst, 'reload schema';
