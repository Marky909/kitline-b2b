-- =============================================================================
-- Migration 0006: Add product image_url column & expand catalog to 12 jerseys
-- (60 SKU variants S–XXL, 72 variable 6-tier bulk pricing rows)
-- =============================================================================

alter table public.products
  add column if not exists image_url text;

-- Update existing 6 products with their crisp local studio photography paths
update public.products set image_url = '/images/products/' || slug || '.jpg'
where slug in (
  'ac-milan-2007-athens-retro-home',
  'barcelona-1999-centenary-split',
  'man-utd-1998-treble-home',
  'brazil-2002-world-cup-home',
  'arsenal-2003-invincibles-away',
  'real-madrid-2011-gold-home'
);

-- Insert 6 additional iconic retro jerseys across Serie A, Bundesliga, Ligue 1, International & Premier League
insert into public.products (
  slug, title, subtitle, description, category, collection, era, kit_type,
  fabric_spec, msrp_npr, base_wholesale_npr, moq, lead_time_days, badges, is_featured, image_url
) values
  (
    'juventus-1996-stars-home',
    'Juventus 1995/96 Rome Stars Home',
    'Serie A Classic • Heavyweight Stripes',
    'Iconic mid-90s black-and-white vertical stripes with crisp white ribbed collar and dense double-stitched hem built for premium streetwear displays.',
    'Serie A', 'Legends Vault', '1990s', 'Home', '220gsm Cotton-Poly Retro Jacquard',
    2250, 1510, 10, 3, array['NEW DROP', 'MOQ 10'], true,
    '/images/products/juventus-1996-stars-home.jpg'
  ),
  (
    'bayern-munich-2001-home',
    'Bayern Munich 2000/01 Milan Home',
    'Bundesliga Icon • Deep Crimson & Slate',
    'Structured crimson torso contrasted with slate-gray shoulder panels and breathable side gussets. High-repeat seller for European club boutiques.',
    'Bundesliga', 'Legends Vault', '2000s', 'Home', '205gsm Interlock Performance Knit',
    2150, 1470, 10, 3, array['BUNDESLIGA', 'MOQ 10'], false,
    '/images/products/bayern-munich-2001-home.jpg'
  ),
  (
    'psg-1995-hechter-home',
    'PSG 1995/96 Hechter Classic Home',
    'Ligue 1 Heritage • Centered Red Stripe',
    'Midnight navy streetwear staple anchored by the classic vertical crimson-and-white stripe. Strong unisex sizing velocity across S–XL.',
    'Ligue 1', 'Modern Icons', '1990s', 'Third', '210gsm Soft-Touch Pique Knit',
    2200, 1480, 10, 3, array['STREETWEAR', 'MOQ 10'], true,
    '/images/products/psg-1995-hechter-home.jpg'
  ),
  (
    'argentina-1986-azteca-home',
    'Argentina 1986 Azteca Champion Home',
    'International • Vintage Sky Stripes',
    'Timeless 1986 sky-blue and white striped archive cut with navy ribbed V-collar. Must-stock hero SKU during World Cup and summer cycles.',
    'International', 'World Cup Archive', '1980s', 'Home', '195gsm Vintage Breathable Mesh',
    2300, 1540, 10, 2, array['1980S ICON', 'MOQ 10'], true,
    '/images/products/argentina-1986-azteca-home.jpg'
  ),
  (
    'liverpool-2005-istanbul-home',
    'Liverpool 2004/05 Istanbul Miracle Home',
    'Premier League • Ruby European Cut',
    'Clean ruby red chassis with white side piping and minimalist crew collar. Consistent top performer for fast-turn wholesale restock runs.',
    'Premier League', 'Centenary Drop', '2000s', 'Special', '200gsm Cool-Dry Aero Mesh',
    2200, 1495, 10, 3, array['BESTSELLER', 'MOQ 10'], false,
    '/images/products/liverpool-2005-istanbul-home.jpg'
  ),
  (
    'inter-milan-2010-treble-home',
    'Inter Milan 2009/10 Treble Home',
    'Serie A • Royal Blue & Black Polo',
    'Deep royal blue and jet black vertical stripes finished with a crisp black polo collar and subtle gold accent trim.',
    'Serie A', 'Modern Icons', '2010s', 'Home', '205gsm Matte Athletic Jacquard',
    2150, 1465, 10, 3, array['NEW DROP', 'MOQ 10'], false,
    '/images/products/inter-milan-2010-treble-home.jpg'
  )
on conflict (slug) do update set
  image_url = excluded.image_url,
  description = excluded.description,
  is_featured = excluded.is_featured;

-- 6-tier pricing for the 6 new jerseys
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

-- Size-run variants (S–XXL) for the 6 new jerseys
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
    ('S', 240),
    ('M', 440),
    ('L', 490),
    ('XL', 310),
    ('XXL', 170)
) as s(size, stock_qty)
on conflict (sku) do nothing;
