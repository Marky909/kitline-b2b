-- =============================================================================
-- Seed Data: RetroKit B2B Wholesale Jersey Catalog & 6-Tier Bulk Pricing
-- Quantity breaks: 10 / 50 / 100 / 200 / 500 / 1,000+ pcs (purely qty-based)
-- Safe to run once in a clean dev/staging Supabase project.
-- =============================================================================

insert into public.products (
  slug, title, subtitle, description, category, collection, era, kit_type,
  fabric_spec, msrp_npr, base_wholesale_npr, moq, lead_time_days, badges, is_featured
) values
  (
    'ac-milan-2007-athens-retro-home',
    'AC Milan 2006/07 Athens Retro Home',
    'Serie A Classic • Player-Grade Embroidery',
    'Heavyweight 210gsm jacquard retro jersey with woven crest, double-needle hem, and breathable panel construction built for high-turn retail racks.',
    'Serie A',
    'Legends Vault',
    '2000s',
    'Home',
    '210gsm Recycled Polyester Jacquard',
    2200, 1520, 10, 3, array['BESTSELLER', 'MOQ 10'], true
  ),
  (
    'barcelona-1999-centenary-split',
    'FC Barcelona 1999 Centenary Split',
    'La Liga Icon • Half-and-Half Cut',
    'Collector-grade centenary edition engineered for boutique retail racks. Pre-shrunk knit, ribbed collar, individual polybag packaging.',
    'La Liga',
    'Centenary Drop',
    '1990s',
    'Special',
    '220gsm Brushed Pique Mesh',
    2400, 1650, 10, 4, array['LIMITED', 'MOQ 10'], true
  ),
  (
    'man-utd-1998-treble-home',
    'Manchester United 1998/99 Treble Home',
    'Premier League • Zip Collar Replica',
    'Signature lace-style collar reproduction with contrast trim and crisp tonal weave. Ideal for high-turn retail size runs.',
    'Premier League',
    'Legends Vault',
    '1990s',
    'Home',
    '205gsm Breathable Interlock',
    2100, 1460, 10, 3, array['TOP MARGIN', 'MOQ 10'], true
  ),
  (
    'brazil-2002-world-cup-home',
    'Brazil 2002 World Cup Champion Home',
    'International • Yokohama Edition',
    'Ultra-vibrant canary yellow shell with contrast raglan piping and breathable mesh side gussets built for tournament season demand.',
    'International',
    'World Cup Archive',
    '2000s',
    'Home',
    '190gsm Cool-Dry Micro-Mesh',
    2000, 1380, 10, 2, array['HIGH VOLUME', 'MOQ 10'], true
  ),
  (
    'arsenal-2003-invincibles-away',
    'Arsenal 2003/04 Invincibles Away',
    'Premier League • Championship Gold',
    'Crisp gold-on-navy throwback cut with stitched crest and structured collar. Frequent restock performer for urban streetwear stockists.',
    'Premier League',
    'Legends Vault',
    '2000s',
    'Away',
    '205gsm Smooth Interlock Knit',
    2200, 1490, 10, 3, array['NEW DROP', 'MOQ 10'], false
  ),
  (
    'real-madrid-2011-gold-home',
    'Real Madrid 2011/12 Gold Trim Home',
    'La Liga • Polo Collar Edition',
    'Minimal crisp-white silhouette finished with metallic gold shoulder piping. Top choice for unisex retail displays and gifting packs.',
    'La Liga',
    'Modern Icons',
    '2010s',
    'Home',
    '200gsm Matte Aero-Knit',
    2150, 1440, 10, 3, array['IN STOCK', 'MOQ 10'], false
  )
on conflict (slug) do nothing;

-- 6-Tier Alibaba-style variable bulk pricing (10 / 50 / 100 / 200 / 500 / 1,000+ pcs)
insert into public.price_tiers (product_id, label, min_qty, max_qty, unit_price_npr)
select p.id, t.label, t.min_qty, t.max_qty, t.unit_price_npr
from public.products p
cross join lateral (
  values
    ('Starter (10+)',     10,   49,   round(p.base_wholesale_npr * 1.00, 0)),
    ('Retail (50+)',      50,   99,   round(p.base_wholesale_npr * 0.92, 0)),
    ('Bulk (100+)',       100,  199,  round(p.base_wholesale_npr * 0.85, 0)),
    ('Wholesale (200+)',  200,  499,  round(p.base_wholesale_npr * 0.78, 0)),
    ('Distributor (500+)',500,  999,  round(p.base_wholesale_npr * 0.70, 0)),
    ('Factory (1,000+)',  1000, null, round(p.base_wholesale_npr * 0.62, 0))
) as t(label, min_qty, max_qty, unit_price_npr)
on conflict (product_id, min_qty) do nothing;

-- Size-run variants (higher warehouse capacity for bulk tiers)
insert into public.product_variants (product_id, sku, size, colorway, stock_qty, reorder_level)
select
  p.id,
  upper(left(replace(p.slug, '-', ''), 8)) || '-' || s.size,
  s.size,
  'Original',
  s.stock_qty,
  40
from public.products p
cross join (
  values
    ('S', 250),
    ('M', 450),
    ('L', 500),
    ('XL', 320),
    ('XXL', 180)
) as s(size, stock_qty)
on conflict (sku) do nothing;
