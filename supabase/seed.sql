insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
)
values
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111111', 'authenticated', 'authenticated', 'cn.user@gourmet-map.local', crypt('password123', gen_salt('bf')), timezone('utc', now()), '{"provider":"email","providers":["email"]}', '{"seed":"cn"}', timezone('utc', now()), timezone('utc', now())),
  ('00000000-0000-0000-0000-000000000000', '22222222-2222-2222-2222-222222222222', 'authenticated', 'authenticated', 'us.user@gourmet-map.local', crypt('password123', gen_salt('bf')), timezone('utc', now()), '{"provider":"email","providers":["email"]}', '{"seed":"us"}', timezone('utc', now()), timezone('utc', now())),
  ('00000000-0000-0000-0000-000000000000', '33333333-3333-3333-3333-333333333333', 'authenticated', 'authenticated', 'jp.user@gourmet-map.local', crypt('password123', gen_salt('bf')), timezone('utc', now()), '{"provider":"email","providers":["email"]}', '{"seed":"jp"}', timezone('utc', now()), timezone('utc', now()))
on conflict (id) do nothing;

insert into auth.identities (id, user_id, identity_data, provider, provider_id, created_at, updated_at)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', '{"sub":"11111111-1111-1111-1111-111111111111","email":"cn.user@gourmet-map.local"}', 'email', 'cn.user@gourmet-map.local', timezone('utc', now()), timezone('utc', now())),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', '{"sub":"22222222-2222-2222-2222-222222222222","email":"us.user@gourmet-map.local"}', 'email', 'us.user@gourmet-map.local', timezone('utc', now()), timezone('utc', now())),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '33333333-3333-3333-3333-333333333333', '{"sub":"33333333-3333-3333-3333-333333333333","email":"jp.user@gourmet-map.local"}', 'email', 'jp.user@gourmet-map.local', timezone('utc', now()), timezone('utc', now()))
on conflict (id) do nothing;

insert into public.countries (code, name, currency_code)
values ('CN', 'China', 'CNY'), ('US', 'United States', 'USD'), ('JP', 'Japan', 'JPY')
on conflict (code) do update set name = excluded.name, currency_code = excluded.currency_code;

insert into public.profiles (id, username, display_name, avatar_url, default_country_code, role)
values
  ('11111111-1111-1111-1111-111111111111', 'cn-foodie', 'Beijing Bites', null, 'CN', 'admin'),
  ('22222222-2222-2222-2222-222222222222', 'us-snacker', 'Brooklyn Plates', null, 'US', 'user'),
  ('33333333-3333-3333-3333-333333333333', 'jp-sipper', 'Tokyo Sips', null, 'JP', 'user')
on conflict (id) do update set username = excluded.username, display_name = excluded.display_name, default_country_code = excluded.default_country_code, role = excluded.role;

insert into public.cities (id, country_code, name, region_name)
values
  ('44444444-4444-4444-4444-444444444441', 'CN', 'Shanghai', 'Shanghai'),
  ('44444444-4444-4444-4444-444444444442', 'US', 'New York', 'New York'),
  ('44444444-4444-4444-4444-444444444443', 'JP', 'Tokyo', 'Tokyo')
on conflict (id) do nothing;

insert into public.creators (id, instagram_handle, display_name, platform, country_code)
values
  ('55555555-5555-5555-5555-555555555551', 'shanghai.eats', 'Shanghai Eats', 'instagram', 'CN'),
  ('55555555-5555-5555-5555-555555555552', 'nyc.after.dark', 'NYC After Dark', 'instagram', 'US'),
  ('55555555-5555-5555-5555-555555555553', 'tokyo.coffee.club', 'Tokyo Coffee Club', 'instagram', 'JP')
on conflict (id) do nothing;

insert into public.places (id, name, slug, category, country_code, city_id, address_text, instagram_handle)
values
  ('66666666-6666-6666-6666-666666666661', 'Luna Dumpling House', 'luna-dumpling-house-shanghai', 'restaurant', 'CN', '44444444-4444-4444-4444-444444444441', '88 Huaihai Road, Shanghai', 'luna.dumplings'),
  ('66666666-6666-6666-6666-666666666662', 'Night Owl Bar', 'night-owl-bar-nyc', 'bar', 'US', '44444444-4444-4444-4444-444444444442', '14 Orchard Street, New York', 'nightowl.bar'),
  ('66666666-6666-6666-6666-666666666663', 'Kissa Bloom', 'kissa-bloom-tokyo', 'cafe', 'JP', '44444444-4444-4444-4444-444444444443', '2-8-3 Meguro, Tokyo', 'kissabloom')
on conflict (id) do nothing;

insert into public.source_posts (id, user_id, creator_id, source_url, platform, caption_text, posted_at)
values
  ('77777777-7777-7777-7777-777777777771', '11111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555551', 'https://instagram.com/reel/cn-1', 'instagram', 'Dumplings worth the queue.', '2026-04-01T10:00:00Z'),
  ('77777777-7777-7777-7777-777777777772', '11111111-1111-1111-1111-111111111111', '55555555-5555-5555-5555-555555555551', 'https://instagram.com/reel/cn-2', 'instagram', 'Late-night noodle crawl.', '2026-04-02T11:00:00Z'),
  ('77777777-7777-7777-7777-777777777773', '22222222-2222-2222-2222-222222222222', '55555555-5555-5555-5555-555555555552', 'https://instagram.com/reel/us-1', 'instagram', 'Cocktails in the Lower East Side.', '2026-04-03T12:00:00Z'),
  ('77777777-7777-7777-7777-777777777774', '33333333-3333-3333-3333-333333333333', '55555555-5555-5555-5555-555555555553', 'https://instagram.com/reel/jp-1', 'instagram', 'Quiet kissa recommendations.', '2026-04-04T13:00:00Z'),
  ('77777777-7777-7777-7777-777777777775', '33333333-3333-3333-3333-333333333333', '55555555-5555-5555-5555-555555555553', 'https://instagram.com/reel/jp-2', 'instagram', 'Tokyo coffee gems.', '2026-04-05T14:00:00Z')
on conflict (id) do nothing;

insert into public.conversions (id, user_id, source_post_id, country_code, status, confidence_score, review_notes, confirmed_at, rejected_at)
values
  ('88888888-8888-8888-8888-888888888881', '11111111-1111-1111-1111-111111111111', '77777777-7777-7777-7777-777777777771', 'CN', 'confirmed', 0.97, 'Matched to Luna Dumpling House', '2026-04-01T12:00:00Z', null),
  ('88888888-8888-8888-8888-888888888882', '11111111-1111-1111-1111-111111111111', '77777777-7777-7777-7777-777777777772', 'CN', 'needs_review', 0.63, 'Possible second venue mentioned', null, null),
  ('88888888-8888-8888-8888-888888888883', '22222222-2222-2222-2222-222222222222', '77777777-7777-7777-7777-777777777773', 'US', 'confirmed', 0.91, 'Resolved to Night Owl Bar', '2026-04-03T15:00:00Z', null),
  ('88888888-8888-8888-8888-888888888884', '33333333-3333-3333-3333-333333333333', '77777777-7777-7777-7777-777777777774', 'JP', 'rejected', 0.22, 'Could not verify the venue', null, '2026-04-04T16:00:00Z'),
  ('88888888-8888-8888-8888-888888888885', '33333333-3333-3333-3333-333333333333', '77777777-7777-7777-7777-777777777775', 'JP', 'confirmed', 0.95, 'Resolved to Kissa Bloom', '2026-04-05T17:00:00Z', null)
on conflict (id) do nothing;

insert into public.place_mentions (id, conversion_id, place_id, creator_id, mention_order, mentioned_name, city_id, country_code, confidence_score)
values
  ('99999999-9999-9999-9999-999999999991', '88888888-8888-8888-8888-888888888881', '66666666-6666-6666-6666-666666666661', '55555555-5555-5555-5555-555555555551', 1, 'Luna Dumpling House', '44444444-4444-4444-4444-444444444441', 'CN', 0.97),
  ('99999999-9999-9999-9999-999999999992', '88888888-8888-8888-8888-888888888883', '66666666-6666-6666-6666-666666666662', '55555555-5555-5555-5555-555555555552', 1, 'Night Owl Bar', '44444444-4444-4444-4444-444444444442', 'US', 0.91),
  ('99999999-9999-9999-9999-999999999993', '88888888-8888-8888-8888-888888888885', '66666666-6666-6666-6666-666666666663', '55555555-5555-5555-5555-555555555553', 1, 'Kissa Bloom', '44444444-4444-4444-4444-444444444443', 'JP', 0.95)
on conflict (id) do nothing;

insert into public.weekly_place_rankings (id, country_code, iso_year, iso_week, place_id, rank_position, confirmed_conversion_count)
values ('aaaaaaaa-1111-1111-1111-111111111111', 'CN', 2026, 14, '66666666-6666-6666-6666-666666666661', 1, 1)
on conflict (id) do nothing;

insert into public.weekly_creator_rankings (id, country_code, iso_year, iso_week, creator_id, rank_position, confirmed_conversion_count)
values ('bbbbbbbb-1111-1111-1111-111111111111', 'JP', 2026, 14, '55555555-5555-5555-5555-555555555553', 1, 1)
on conflict (id) do nothing;
