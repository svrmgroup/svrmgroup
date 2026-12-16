CREATE OR REPLACE FUNCTION public.listing_is_public(_kind text, _slug text)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT CASE
    WHEN _kind = 'vehicle' THEN EXISTS (
      SELECT 1 FROM public.cms_vehicles v
      WHERE v.slug = _slug AND v.published
    )
    WHEN _kind = 'stay' THEN EXISTS (
      SELECT 1 FROM public.cms_stays s
      WHERE s.slug = _slug AND s.published
    )
    WHEN _kind = 'tour' THEN (
      EXISTS (
        SELECT 1 FROM public.cms_tours t
        WHERE t.slug = CASE
          WHEN _slug LIKE 'package:%' THEN split_part(_slug, ':', 2)
          ELSE _slug
        END
        AND t.published
      ) OR (
        NOT EXISTS (
          SELECT 1 FROM public.cms_tours t
          WHERE t.slug = CASE
            WHEN _slug LIKE 'package:%' THEN split_part(_slug, ':', 2)
            ELSE _slug
          END
        )
        AND CASE
          WHEN _slug LIKE 'package:%' THEN split_part(_slug, ':', 2)
          ELSE _slug
        END IN (
          'bo-kaap-cooking-tour', 'cape-peninsula', 'safari', 'hunting',
          'cultural', 'adventure', 'marine', 'garden-route', 'aerial',
          'culinary', 'wellness', 'photography', 'group-travel', 'romantic',
          'aquila-safari'
        )
      )
    )
    WHEN _kind = 'service' THEN (
      EXISTS (
        SELECT 1 FROM public.cms_items i
        WHERE i.kind = 'service'
          AND i.slug = CASE
            WHEN _slug LIKE 'airport-%' THEN 'airport-transfer'
            ELSE _slug
          END
          AND i.published
      ) OR (
        NOT EXISTS (
          SELECT 1 FROM public.cms_items i
          WHERE i.kind = 'service'
            AND i.slug = CASE
              WHEN _slug LIKE 'airport-%' THEN 'airport-transfer'
              ELSE _slug
            END
        )
        AND CASE
          WHEN _slug LIKE 'airport-%' THEN 'airport-transfer'
          ELSE _slug
        END IN ('airport-transfer', 'yacht-charter', 'secure-transport')
      )
    )
    ELSE false
  END;
$$;