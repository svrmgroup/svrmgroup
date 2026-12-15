CREATE OR REPLACE FUNCTION public.listing_is_public(_kind text, _slug text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT NOT EXISTS (
    SELECT 1 FROM public.cms_vehicles WHERE _kind = 'vehicle' AND slug = _slug AND NOT published
    UNION ALL SELECT 1 FROM public.cms_stays WHERE _kind = 'stay' AND slug = _slug AND NOT published
    UNION ALL SELECT 1 FROM public.cms_tours WHERE _kind = 'tour' AND slug = _slug AND NOT published
    UNION ALL SELECT 1 FROM public.cms_items WHERE _kind = 'service' AND slug = _slug AND NOT published
  ) AND _kind IN ('vehicle','stay','tour','service');
$$;

CREATE OR REPLACE FUNCTION public.get_listing_photos(_kind text, _slug text)
RETURNS TABLE(id uuid, listing_kind text, listing_slug text, storage_path text, caption text, alt_text text, sort_order integer, is_cover boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT p.id, p.listing_kind, p.listing_slug, p.storage_path, p.caption, p.alt_text, p.sort_order, p.is_cover
  FROM public.listing_photos p
  WHERE p.listing_kind = _kind AND p.listing_slug = _slug
    AND (public.listing_is_public(_kind, _slug) OR public.has_role(auth.uid(), 'admin'))
  ORDER BY p.sort_order, p.created_at;
$$;

CREATE OR REPLACE FUNCTION public.is_listed_photo_path(_path text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.listing_photos p
    WHERE p.storage_path = _path AND public.listing_is_public(p.listing_kind, p.listing_slug));
$$;

DROP POLICY IF EXISTS "Staff can see themselves" ON public.staff;
CREATE POLICY "Staff can see themselves" ON public.staff FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) AND status <> 'inactive');

DROP POLICY IF EXISTS "Staff view own assignments" ON public.booking_assignments;
CREATE POLICY "Staff view own assignments" ON public.booking_assignments FOR SELECT TO authenticated
  USING (staff_id IN (SELECT s.id FROM public.staff s WHERE s.user_id = (select auth.uid()) AND s.status <> 'inactive'));

CREATE OR REPLACE FUNCTION public.rental_requests_prepare()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN NEW.estimated_total := NULL; END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS trg_rental_requests_prepare ON public.rental_requests;
CREATE TRIGGER trg_rental_requests_prepare BEFORE INSERT ON public.rental_requests
  FOR EACH ROW EXECUTE FUNCTION public.rental_requests_prepare();