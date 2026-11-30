DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['telkomsel','indosat','xl','tri','axis','smartfren'] LOOP
    EXECUTE format('CREATE TABLE public.%I (id bigserial PRIMARY KEY, prefix text, city text, provider text, sim_card text, province text, nation text, latitude text, longitude text)', t);
    EXECUTE format('CREATE INDEX %I ON public.%I (prefix)', t || '_prefix_idx', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;

CREATE TABLE public.rate_limit (
  id bigserial PRIMARY KEY,
  ip_address varchar(64) NOT NULL,
  request_count integer NOT NULL DEFAULT 1,
  window_start bigint NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (ip_address, window_start)
);
GRANT ALL ON public.rate_limit TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.rate_limit_id_seq TO service_role;
ALTER TABLE public.rate_limit ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.hlr_check_rate_limit(_ip text, _window_ms bigint, _max integer)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _ws bigint := (floor(extract(epoch from now()) * 1000 / _window_ms) * _window_ms)::bigint;
DECLARE _count integer;
BEGIN
  DELETE FROM public.rate_limit WHERE window_start < _ws;
  INSERT INTO public.rate_limit (ip_address, request_count, window_start) VALUES (_ip, 1, _ws)
  ON CONFLICT (ip_address, window_start) DO UPDATE SET request_count = rate_limit.request_count + 1
  RETURNING request_count INTO _count;
  RETURN _count;
END $$;
REVOKE ALL ON FUNCTION public.hlr_check_rate_limit(text, bigint, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.hlr_check_rate_limit(text, bigint, integer) TO service_role;