# CHANGELOG

## 0.23.0 — 2026-12-19

Generated from the API as deployed on 2026-12-19. Everything new is
optional, so existing code keeps working.

### Added

- **`node_type` on every Vedic request: `"mean"` (default) or `"true"`.**
  It picks the lunar node used for Rahu and Ketu in the whole calculation.
  Natal, KP, Lal Kitab,
  Varshaphal, Prashna and transit answers carry `node_type`, the node used. Western requests accept
  the field; Western answers do not use it.
- **Calendar-day lists in `CivilDay`** (Panchanga with `day: "civil"`):
  `tithis`, `nakshatras`, `yogas` and `karanas`, each with its own start and
  end, covering local midnight to midnight. New types: `CivilDayTithi`,
  `CivilDayNakshatra`, `CivilDayYoga`, `CivilDayKarana`.

## 0.22.0 — 2026-12-19

Generated from the API as deployed on 2026-12-19.

### Changed

- **Dates from 1800 to 2399.** This is the range the calculations cover.
  The descriptions of `westernMoonPhase`, `westernMoonCalendar` (`year`) and
  `ayanamsha` say so (was 1-3000 on the moon calls). A date outside it gets
  a 422 validation error with a clear message.
- **Porutham and Thirumana Porutham** follow Kalaprakasika (1917). The
  descriptions say so. See the API changelog for what changed in the
  answers.

### Added

- `from_date` and `to_date` on `AshtottariRequest`: get only the periods
  running in a date range, as in Vimshottari.
- `attribution` on the `geocode` answer: credit for the place data.

## 0.21.0 — 2026-12-17

Generated from the API spec that ships with this release. The answers do not
change.

A minor release, not a patch: the types of these fields change (they can
now be missing), so typed code that reads them may need a check.

### Fixed

- **Types for the old fields.** These are now optional (`?`), so code
  written against the types handles their absence:
  - `breakdown` on `matchmaking`, `matchmakingDashakoot`,
    `matchmakingPorutham` and `matchmakingThirumanaPorutham`, and
    `max_per_koota` on `matchmakingDashakoot`. Use `kootas`, `poruthams`
    and `koota_max`.
  - `origins` on every crystal answer. It has no replacement.
  - `plane` on each Lo Shu number (`loShu`). It is still sent.
- The SDK does not check answers at run time, so calls did not fail before;
  only the types said these fields were always there.
- The old fields now stay until **2027-02-01** (was 2026-12-21).

## 0.20.0 — 2026-12-09

Generated from the API as deployed on 2026-12-09.

### Added

- **`dreamInterpret`** (`POST /v1/dreams/interpret`): send a dream as the
  dreamer tells it, in English (up to 5,000 characters), and get back every
  dream symbol it names, in the order it names them, with the situations
  whose words the text also uses and the full symbol. Optional
  `max_symbols` (1-25, default 10). The same text always gives the same
  answer. Types: `DreamInterpretRequest`, `DreamInterpretResponse`,
  `DreamInterpretMatch`.
- **`dreamSymbols`, new query options**: `q` (search names and aliases),
  `archetype`, `tone`, `letter`, and paging with `limit` and `offset`.
- **Dream symbols, new fields**: `aliases`, `traditional_meaning` and
  `vedic_in_texts` on each symbol; `matched`, `offset`, `next_offset` and
  `query` on the list answer. `traditions_agree` can now also be
  `not_comparable`.
- **Crystals, new field**: `health_note` on each crystal (also in the natal
  crystal recommendations): one line saying the healing texts are given as
  per traditional belief.

No field was removed or renamed.

## 0.19.0 — 2026-12-06

Generated from the API as deployed on 2026-12-06.

### Added

- **Lal Kitab chart, new fields** (from the 1952 Lal Kitab): `alone_effect`
  and `reference` on each planet, `reference` on each house,
  `verse_effects`, `combination_items`, `house_1_strength`, and
  `chart_types.notes`.
- **Lal Kitab remedies, new fields**: on each remedy `quick_remedy`,
  `protection`, `malefic_signs`, `helpful`, `helper_remedy` and `helped_by`;
  `malefic_signs` on `not_remediable`; and `remedy_period`, `remedy_rules`
  and `marriage_remedies` on the answer.
- **Lal Kitab annual chart**: `grace_days`.

No field was removed or renamed.

## 0.18.0 — 2026-12-05

Generated from the API as deployed on 2026-12-05.

### Added

- **`lalKitabAnnualChart`** (`POST /v1/astro/lal-kitab/annual-chart`): the
  Lal Kitab annual chart (varshphal) for one year of life, 1-120, from the
  1952 Lal Kitab table, with the month each planet acts in, the planet of
  deceit for the year and the 35-year cycle ruler.
- **Lal Kitab chart, new fields** (all from the 1952 Lal Kitab): friends,
  equals and enemies; aspects; sleeping and kayam (firm) state; house lords
  of blank houses, fate-awakening planet and ages; artificial planets,
  eclipses, special effects, confrontations; chart types (blind, adult,
  minor, pious); the Moon chart; and the debt (rin) conditions.

No field was removed or renamed.

## 0.17.1 — 2026-12-04

Generated from the API as deployed on 2026-12-04.

### Changed

- Descriptions only: the natal chart, Western natal chart, eclipses and
  reference charts methods no longer name an ephemeris (Asterwise now
  calculates with its own engine, built on NASA JPL DE440). No code,
  field or type changed.

## 0.17.0 — 2026-12-02

Generated from the API as deployed on 2026-12-02.

### Added

- **42 more name labels.** Values that are themselves names now carry a
  label beside them too, in the same way as 0.16.0: for example
  `nature_label`, `dignity_label`, `paksha_label`, `element_label`,
  `verdict_label`, `phase_label`, `suit_label`, `yes_no_label` and
  `sade_sati_phase_label`. Like the other labels they are only sent when an
  answer is in a language other than English, so every public answer leaves
  them empty (`undefined`) for now.

### Changed

- Field description: "Makar Sankranti" (was "Makara Sankranti"), the one
  spelling used everywhere.

No fields were removed or renamed.

## 0.16.0 — 2026-11-26

Generated from the API as deployed on 2026-11-26.

### Added

- **A fixed id beside every name.** Every name in an answer (planet, sign,
  nakshatra, house lord, yoga, dosha, koota, tarot card, crystal and the
  rest) now has a typed id next to it: `sign` with `sign_id`, `planets` with
  `planet_ids`, a record's `name` with `id`. Ids are lower case and never
  translated, so match on them instead of the display name.
  The full list is on the Names and IDs page: https://docs.asterwise.com/reference/names-and-ids/
- **Name labels, ready for other languages.** Each name can also carry its
  name in the answer's language: `<field>_label` (or `<field>_labels` for a
  list), `label` on a named record (`name_label` when the record already has
  a `label`), `label_text` for a field that is itself called `label`,
  `yoga_label`, `type_labels` on doshas and `compatibility_level_label`. The
  response envelope gains `key_labels` for maps keyed by names or ids. These
  fields are only sent when an answer is in a language other than English.
  Every answer is English today, so they stay empty (`undefined`) for now.
- Ashtottari Dasha: `niyama` reports both classical conditions
  (`rahu_condition`, BPHS 46.17, the one applied; `paksha_condition`,
  BPHS 46.23, reported only). New types `AshtottariNiyama` and
  `AshtottariNotApplicableResponse`.
- Western events: lunation events carry `title_id` (for example `full_moon`).
- Matchmaking: `kootas` (Ashtakoota, Dashakoot) and `poruthams` (Porutham,
  Thirumana Porutham), each koota or porutham under its id, with `koota_max`
  on Dashakoot. They replace `breakdown` and `max_per_koota`, which stay
  until 2026-12-21.

### Changed

- `ashtottariDasha()` now returns either the dasha periods or the
  not-applicable answer (`applicable: false` with `reason`), matching what
  the API sends. Before, the type promised dasha periods even for a chart
  where Ashtottari does not apply; check `applicable` (or `"periods" in data`)
  first.
- Crystals: `origins` is deprecated and will be removed on 2026-12-21.
- Method help texts follow the current API descriptions.

## 0.15.0 — 2026-11-04

Generated from the API as deployed on 2026-11-04.

### Added

- `westernChart()`: `POST /v1/western/chart` draws a Western (tropical)
  natal chart wheel and returns it as an SVG string (`data.svg`). It shows
  the signs, house cusps and the AC/DC and MC/IC axes, the 10 planets, the
  lunar nodes, Chiron and Black Moon Lilith, and aspect lines, with the same
  positions, cusps and aspects as `westernNatalChart()`. Options: `theme` (light
  or dark), `colors`, `transparent`, `glyphs` (symbols or letters),
  `show_degrees`, `show_aspects`, `minor_aspects`, `show_points`, `node`
  (true or mean), `show_details`. Without a birth time the wheel has no
  houses.
- New types `WesternChartRequest`, `WesternChartColors`,
  `WesternChartResponse`.

## 0.14.0 — 2026-11-04

Generated from the API as deployed on 2026-11-04.

### Added

- `DashaRequest` takes optional `from_date` and `to_date` (YYYY-MM-DD, UTC).
  The dasha answer then holds only the periods running in that range, at
  every level, so a five-level timeline for one year is about 110 KB instead
  of over 20 MB. `interpretation` still describes today's periods.
- With both dates set no more than 10 years apart, a `levels` 4 or 5 request
  counts as 1 call toward the per-minute limit instead of 3 or 10.

## 0.13.2 — 2026-11-03

Generated from the API as deployed on 2026-11-03. No methods or models
changed.

### Changed

- `chartSvg` help text matches the API: North Indian charts number each house
  with its sign (Mesha = 1), South Indian charts show house numbers counted
  from the Lagna, and East Indian charts show sign names only.
- The API now spells Scorpio "Vrishchika" in every Vedic answer, including
  ashtakavarga sign keys. If your code matches the older "Vrischika",
  update it; the API still accepts both spellings as input.

## 0.13.1 — 2026-10-29

Generated from the API as deployed on 2026-10-29. No methods or models
changed.

### Changed

- `chartSvg` help text matches the API: it lists the `vargas` field and the
  ↑ (exalted) and ↓ (debilitated) marks in the legend.
- API keys work once the account's email is confirmed. Until then calls
  return 403 `email_not_verified` (already one of the SDK's error codes);
  confirm the email and the same key works.

## 0.13.0 — 2026-10-28

Generated from the API as deployed on 2026-10-28 (chart drawings and
Western points). Nothing removed: every method and model from 0.12.2 is
still here.

### Added

- Chart pictures: `chartSvg` takes `vargas` (any of D1, D2, D3, D4, D7, D9,
  D10, D12, D16, D20, D24, D27, D30, D40, D45, D60) and `styles` (north,
  south, east) and returns those divisional charts in `vargas`
  (`VargaChartSvgs`). New drawing options: `show_degrees`, `theme` (light/dark),
  `colors` (`ChartColors`, hex), `transparent` and `show_details`.
- Western points: `westernNatalChart` returns `points` (`WesternPoint`): mean and
  true North and South Node, mean Lilith (Black Moon) and Chiron. Solar,
  lunar and planetary returns include them in their chart too.
- Daily factors (Vedic and Western) take `target_time` (HH:MM, 12:00 by
  default): the moment of the day the sky is read. Panchanga calendar days
  include `moon_rashi`, the Moon's sign spans for the day.
- `getMyUsage({ client })` (the usage is in `data.data`): this month's calls used, monthly limit, per-minute limit and
  reset date for your account (`GET /v1/keys/me/usage`). Not billed; 60 calls
  a minute per key. Written by hand, since the generated spec leaves out the
  account routes.
- Fields the API already sends, now typed: `vela` on Choghadiya periods,
  `needs_birth_time` on dosha and yoga results, `imbalance` on Papa Samyam,
  `verse` on Pitru Dosha combinations, `indicators` and `source` on Pitru
  Dosha, and `minimum_poruthams_met` on Porutham.

### Changed

- Western synastry, composite and compatibility requests type each person as
  `WesternBirthInput`. It has the same fields as `BirthInput`; the
  description says the tropical zodiac is always used. Existing TypeScript code
  compiles unchanged.
- The classic chart pictures have a refreshed look: left-aligned title,
  Cancer shown as "Cn", new ↑/↓ marks for exalted and debilitated grahas,
  and a slightly taller image. Positions are unchanged.
- Daily factors: `instant_utc` is the `target_time` moment (still local noon
  when `target_time` is left out).
- Daily factors: a `state` row's `at_utc` is the moment its value was read;
  the value can change later that day.
- Pitru Dosha: each combination's `weight` is 1 (each one counts once).
- Endpoint and field descriptions updated to match the API.

## 0.12.2 — 2026-10-26

Description text only, matching the API as deployed on 2026-10-26. No method,
model or field changed.

### Changed

- Endpoint and model descriptions name no third-party reference software: the
  reference charts come from an independent reference implementation, and the
  matchmaking verdict is described as following the published Ashtakoota bands.

## 0.12.1 — 2026-10-16

Generated from the API as deployed on 2026-10-16. No method added, removed
or renamed.

### Changed

- `panchangaCalendarPost` accepts `location` (a city name) as the GET form already
  did; `lat` and `lon` are optional when `location` is given.
- Every request field and query parameter now has a description in the
  type comments (42 had none).
- The two GET forms of the monthly panchanga calendar and business-name
  numerology are GET twins of their POST forms, like the place-and-date
  GETs: same answer, same fields. The API therefore counts 129 endpoints,
  not 131; every method is still here.
- README: the "What you can build" table counts endpoints and adds up to
  129; package description says 129 endpoints.

## 0.12.0 — 2026-10-12

Generated from the API as deployed on 2026-10-12. Ten new endpoints and
additive upgrades across the Vedic and Western tracks; nothing removed or
renamed. GET twins of the place-and-date endpoints are included as
`*_get` methods.

### Added

- `tarabala` — Tarabala and Chandrabala over 1 to 31 days with the Moon's
  star and sign change times.
- `vedic_daily_factors` / `western_daily_factors` — every classical factor
  for a person on a day in one shape: raw value and range, frame, verdict
  by its own rule, rule source, signification ids, time. No weighting.
- `vedic_events` / `western_events` — one timeline for 1 to 31 days:
  ingresses, stations, Moon changes, natal contacts, eclipses, dasha or
  profection changes, each with its exact time.
- `western_horary` — the chart of a question moment with Lilly's rules named.
- `western_day` — planetary hours, void-of-course Moon and Moon sign changes
  for one calendar day at a place.
- `vedic_significations` / `western_significations` — BPHS and Lilly house
  and planet significations with stable ids.
- `reference_charts` — published test charts with independent reference
  values.
- `panchanga_get`, `panchanga_hora_get`, `panchanga_rahu_kaal_get`,
  `panchanga_choghadiya_get`, `western_planetary_hours_get`,
  `western_void_of_course_get`, `western_day_get` — cacheable GET twins.
- Panchanga windows (hora, rahu kaal, choghadiya, Tamil, panchanga timings):
  `*_at` (ISO local with date and offset) and `*_utc` beside every HH:MM
  field; 'status` = `no_sunrise` at polar latitudes instead of an error;
  panchanga `day=civil` adds `civil_day`; timings include `horas` and a
  `nature` tag per window.
- `birth_time_provided` on every personal response; natal and gochar carry
  `tropical_sign` labels; Western transits take 'snapshot_time` and
  'snapshot_timezone` and report 'snapshot_utc`.
- Every response carries the `X-Calc-Version` header (engine build).

## 0.11.0 — 2026-10-11

Generated from the API as deployed on 2026-10-11. Four new Western endpoints
and three additive upgrades; nothing removed or renamed.

### Added

- `western_void_of_course` — void-of-course Moon periods in a date range
  (traditional rule: last exact Ptolemaic aspect to Sun–Saturn before the
  Moon leaves its sign, Lilly 1647).
- `western_planetary_hours` — the 24 planetary hours for a date and place
  with local and UTC times.
- `western_profections` — annual profections: profected whole-sign house,
  sign and lord of the year, plus the next twelve years. Birth time required.
- `western_eclipses` — solar and lunar eclipses in a range (up to 10 years)
  with natal planets and angles within 3° of the eclipse degree.
- Western transits (daily/weekly/monthly): `exact_at` and `days_to_exact` on
  every transit aspect; `natal_house` on every transiting planet; request
  `house_system`; response `house_system` and `birth_time_provided`.
- `/v1/astro/transits`: request `ayanamsa` (`lahiri` default, `raman`, `kp`,
  `tropical`); response `zodiac` and `ayanamsa`; sign names and zodiac on
  every ingress and station event.
- Gochar (`/v1/astro/gochar`): `favorable_reason` on each transit row;
  `quality`, `interpretation` and `themes` now always agree with
  `is_favorable_from_moon` (bindu override included) and carry descriptions.

### Changed

- Compatibility person `name` description: required, but only the birth
  date changes the score.

## 0.10.0 — 2026-10-08

Generated from the API as deployed on 2026-10-08, after a full accuracy pass
of the calculation engines against classical texts and reference software.
Requests are unchanged apart from the new optional inputs below; most
changes are new response fields and corrected values.

### Added

- Western natal and solar return charts: `WesternPlanetPosition.essential_dignities`
  (William Lilly's full scoring: domicile, exaltation, triplicity, term, face,
  detriment, fall, peregrine and a total) and `WesternNatalResponse.sect`
  (`day` or `night`).
- Dashas: `dasha_start_date` and `balance_years` on the first Vimshottari,
  Yogini and Ashtottari period.
- KP: `KpChartResponse.house_basis` and per-planet `rasi_house`;
  `KpHouseSignificators.strength_order` (strongest first);
  `KpRulingPlanetsResponse.target_timezone` and `local_time_status`.
- Pitra dosha: `combinations_detail` (`PitruCombination`: name, description,
  factors, weight).
- Gochar: `ashtakavarga_score_reduced` and `bindu_override`.
- Varshaphal: `vara_lord` (the weekday lord, which `year_lord` has always
  returned).
- Sade Sati: `segments` and `is_interrupted` on each phase, period and small
  panoti, so retrograde re-entries show up (`SadeSatiPeriod`,
  `SadeSatiPhase`, `SaturnStay`).
- Moon phase: `next_phase_at`, `computed_at`, `principal_phase`,
  `principal_phase_at` (exact phase instants).
- Transits: `datetime_utc` on ingress and station events.
- Festivals: `tithi_at_moonrise` for moonrise rules such as Karva Chauth.
- Biorhythm: `trend` (rising, falling or turning).
- Western composite, progressed and solar arc planets: `dignity_disputed`;
  composite aspects add `planet_a` / `planet_b` (`CompositeAspectSchema`).
- Numerology: mobile and vehicle numbers return `master_number`, `digits_used`
  and `country_code`; `MobileNumberRequest.country` and a `country` query on
  `mobileNumber` (optional ISO country the number is dialled in); name
  correction returns `expression_karmic_debt`, `soul_urge_karmic_debt` and
  `personality_karmic_debt`; Lo Shu numbers add `lo_shu_plane`.
- Rudraksha: `how_to_wear`.
- Optional `timezone` for tarot card of the day, and `date` / `timezone`
  for angel number of the day.

### Changed

- Named types replace open records in four places: `KpChartResponse.planets`
  (`KpPlanet`), `KpSignificatorsResponse.significators`
  (`KpHouseSignificators`), `SadeSatiResponse.all_periods` (`SadeSatiPeriod`)
  and `CompositeResponse.aspects` (`CompositeAspectSchema`, a superset of the
  old `SynastryAspectSchema` fields). Casts that treated these as
  `Record<string, unknown>` may need removing.
- `GemstoneResponse.secondary` is optional.

### Values now match the classical sources

- Dashas: Vimshottari sub-periods at birth, Yogini over three full cycles,
  Ashtottari nakshatra groups and applicability, Char Dasha by K.N. Rao's
  own rules.
- KP: planet houses are cusp to cusp; ruling planets default to the current
  moment in the place's own time zone.
- Divisional charts and strength: D30 and D60 tables, Vimshopaka and
  Shadbala (checked against B.V. Raman's worked example).
- Yogas, doshas and gochar: full graha drishti, whole-sign house lords,
  vedha pairs; Mangal dosha is cancelled only by a Jupiter or Venus that is
  not debilitated or combust.
- Varshaphal: the solar return nearest the birthday, Muntha, Tri-Rashi lord,
  Ithasala, Sahams and Harsha Bala.
- Festivals, moon phases and Sade Sati dates; gems and crystals follow one
  functional benefic rule (54 crystals).
- Western: hemisphere counts, applying aspects, progressed Ascendant and
  sign compatibility scores.
- Numerology: names are reduced part by part with karmic debt found
  anywhere in the reduction; Y is always a consonant; mobile numbers leave
  the country code out; Lo Shu planes follow the Lo Shu square; lucky
  numbers are 1-9 plus your core numbers.

## 0.9.1 — 2026-10-08

### Changed

- `LalKitabRequest.ayanamsa` is `'lahiri' | 'raman' | 'kp'` (was also
  `'tropical'`), and the API now uses the one sent (it used Lahiri for every
  value before). Tropical is refused: Lal Kitab starts from the sidereal
  Indian chart.

## 0.9.0 — 2026-10-08

Generated from the API as deployed on 2026-10-08, where Lal Kitab now follows
the 1952 Lal Kitab: houses are counted from the lagna, and every table and
remedy cites the book.

### Changed

- `LalKitabPlanetRemedy` drops `kachcha_ghar` and `priority` (neither is in
  the 1952 text; the API no longer sends them) and adds `effect` and
  `malefic_reasons`. Code reading the old fields stops compiling.
- `lalKitabRemedies` lists only planets that need a remedy, not all nine.

### Added

- `LalKitabRemediesResponse`: `ascendant`, `not_remediable`, `rin_remedies`,
  `rule`, `sources`, `birth_time_provided`.
- `LalKitabRemedyItem`: `page`, `condition`, `note`; `type` is the union
  `'donation' | 'keep' | 'avoid' | 'remedy'`.
- `LalKitabChartResponse`: `ascendant`, `sources`, `birth_time_provided`.
- Types `LalKitabAscendant`, `LalKitabNotRemediable`, `LalKitabRinRemedy`,
  `LalKitabRinFound`.

### Fixed

- `LalKitabRequest.ayanamsa` says it is ignored (Lal Kitab always uses Lahiri).

## 0.8.0 — 2026-10-06

Generated from the API as deployed on 2026-10-06. Requests on the wire are
unchanged; the types now say what the API has always required.

### Changed

- `time` is required (`string`, was `string | null` and optional) on the 16
  endpoints that always rejected a request without it: `kpChart`,
  `kpSignificators`, `atmakaraka`, `charDasha`, `ishtaDevata`, `varshaphal`,
  `varshaphalSaham`, `varshaphalHarshaBala`, `gochar`, `dashaTransits`,
  `remedies`, `gemstones`, `nakshatraPrediction`, `pitraDosha`,
  `ghatChakra`, `crystalsRecommendNatal`. Code that omitted it failed at the
  API; now it fails to compile.
- `pitraDosha`, `ghatChakra` and `crystalsRecommendNatal` take their own body
  types (`PitruDoshaRequest`, `GhatChakraRequest`, `NatalCrystalRequest`)
  instead of `BirthInput` / `NatalRequest`, which other endpoints share
  without requiring a time. The fields are the same apart from `time`
  (and `NatalCrystalRequest` has no `include_interpretation`, which the
  endpoint never read).

### Added

- `prashna` accepts every ayanamsa: `'raman'` and `'tropical'` as well as
  `'lahiri'` and `'kp'`.

### Fixed

- Five method descriptions no longer mention "Core tier" or "Vedic tier"
  plans, which don't exist.

## 0.7.0 — 2026-10-05

Same API, same methods, same request and response types. Generated with
`@hey-api/openapi-ts` 0.99 (was 0.96). The minor version moves because
strict TypeScript code that reads `res.response` may need a one-character
change.

### Changed

- `request` and `response` on a result are now typed as optional (unless
  you pass `throwOnError: true`, where they stay required). They could
  always be missing at run time: on a network failure (no connection, DNS,
  timeout) 0.6.x also returned `response: undefined` while typing it as
  always present. Write `res.response?.status` instead of
  `res.response.status`.
- Two failures that used to reject the promise now come back as an error
  result like any other, and still throw with `throwOnError: true`: a
  success response whose body isn't valid JSON, and a request that can't be
  built (for example an invalid `baseUrl`). Every other case, including
  HTTP errors and network failures, behaves as in 0.6.1.
- Each method now declares its return type (`RequestResult<…>`), so editors
  show it directly. `asterwise/client` also exports `ClientMeta`, for typing
  the `meta` option.

### Upgrading

```ts
const res = await natalChart({ body });
if (res.error) {
  console.error(res.response?.status ?? "no response", res.error);
} else {
  console.log(res.data);
}
```

## 0.6.1 — 2026-10-05

No changes to how you call the SDK.

### Fixed

- No runtime dependencies. 0.6.0 listed `@hey-api/client-fetch`, which the
  SDK never imports (its HTTP client is bundled in `asterwise/client`) and
  which pulled the whole `@hey-api/openapi-ts` code generator, and its
  vulnerable `js-yaml` 4.1.1, into every app that installed the SDK.
- `geocode` description: "Returns up to `limit` matches (default 5, at most
  10)" instead of a raw `{limit}`.

### Added

- `ErrorCode` value `'account_action_limit_exceeded'` (dashboard only: a
  deletion code asked for too often, or a data export already running).

## 0.6.0 — 2026-10-04

Regenerated from the API as deployed on 2026-10-04. Existing calls keep
working; the minor version moves because error codes were removed.

### Added

- `lifePathPost`, `luckyNumbersPost`, `mobileNumberPost` and
  `vehicleNumberPost`, with body types `LifePathRequest`,
  `LuckyNumbersRequest`, `MobileNumberRequest` and `VehicleNumberRequest`.
  They send the birth date, name, phone or plate number in the request body
  instead of the URL, where proxy and server logs keep it. Same results as
  the old methods.
- `ErrorCode` values `'session_required'`, `'email_not_verified'` and
  `'login_attempts_exceeded'` (the generated type and `ALL_ERROR_CODES`; dashboard and account routes only).

### Changed

- `PersonalYearPostRequest['name']` is optional; the calculation never used it.

### Deprecated

- `lifePath`, `personalYear`, `luckyNumbers`, `mobileNumber` and
  `vehicleNumber` (the `GET` forms) are marked `@deprecated`. They keep
  working for at least 12 months; switch to the `…Post` functions.

### Removed

- Eight `ErrorCode` values for magic-link sign-in, which the API removed:
  `magic_link_not_found`, `magic_link_already_used`, `magic_link_expired`,
  `magic_link_ip_limit_exceeded`, `magic_link_email_limit_exceeded`,
  `exchange_code_not_found`, `exchange_code_already_used`,
  `exchange_code_attempt_limit_exceeded`. Only the website's sign-in pages
  could receive them.

## 0.5.0 — 2026-10-04

Regenerated from the API as deployed on 2026-10-04. No function or request
field changed.

### Removed

- `ErrorCode` values `'endpoint_restricted'` and `'invalid_key_name'` (the
  generated type and `ALL_ERROR_CODES`). Both came only from the API's old
  unauthenticated `POST /v1/keys` route, which was retired; the SDK never
  called it. Keys are created in the dashboard.

## 0.4.0 — 2026-10-04

Regenerated from the API as deployed on 2026-10-04. No function or request
field changed. The minor version moves because five error codes were
removed, which can break code that names them.

### Removed

- Five `ErrorCode` values the API never returned:
  `'date_out_of_supported_range'`, `'polar_latitude_unsupported'`,
  `'interpretation_not_found'`, `'insufficient_tier'`,
  `'dependency_unavailable'` (the generated `ErrorCode` type and
  `ALL_ERROR_CODES`). Dates outside 1800-01-01 to 2099-12-31 come back as
  `'validation_error'`, as they already did.

### Fixed

- Natal crystal recommendation doc comment: "the Trikona Trikona
  lordship" and "lordsing" typos.

## 0.3.1 — 2026-09-28

Regenerated from the API as deployed on 2026-09-28 (engine 7d68ba3).
Additive only: no function, field or type was removed or narrowed.

### Added

- `utc_offset?: string | null` (`±HH:MM` or `±HH:MM:SS`) on every
  birth-data request type: an explicit offset that overrides the time
  zone's.
- `NatalResponse.birth_moment?: BirthMoment`: the UTC instant the chart
  used, the offset applied, `offset_basis` (`'iana' | 'local_mean_time' |
  'explicit_offset'`) and `local_time_status` (`'ok' | 'nonexistent' |
  'ambiguous'`).
- `AyanamshaSystemValue.true_value_decimal`: mean ayanamsa plus nutation,
  the offset the API subtracts from apparent positions. `value_decimal`
  stays the mean value.

The API fixes that came with these fields apply to 0.3.0 as well. See
https://docs.asterwise.com/reference/changelog.

## 0.3.0 — 2026-09-28

Regenerated from the API as deployed on 2026-09-28. No function was
removed; 118 functions, as before.

### Changed

- **45 operations now have typed responses instead of `unknown`**:
  `atmakaraka`, `ayanamsha`, `charDasha`, `dashaTransits`, `gemstones`,
  `ghatChakra`, `gochar`, `ishtaDevata`, `matchmakingDashakoot`,
  `matchmakingPapasamyam`, `matchmakingPorutham`,
  `matchmakingThirumanaPorutham`, `muhurta`, `nakshatra`,
  `nakshatraPrediction`, `pitraDosha`, `planetNature`, `pujaSuggestions`,
  `remedies`, `rudraksha`, `varshaphal`, `varshaphalHarshaBala`,
  `varshaphalSaham`, the four Vedic and four Western horoscope functions,
  `kpChart`, `kpRulingPlanets`, `kpSignificators`, `lalKitabChart`,
  `lalKitabRemedies`, `businessName`, `businessNamePost`, `chaldean`,
  `loShu`, `mobileNumber`, `nameCorrection`, `vehicleNumber`, `prashna`
  and `westernBiorhythm`. Runtime behaviour is unchanged; casts you wrote
  for `unknown` can be removed.

### Added

- Panchanga: the whole panchanga day (every tithi, nakshatra, yoga and
  karana with start and end times and kshaya/vriddhi flags; sunrise,
  sunset, moonrise, moonset; masa, samvat, ritu, ayana; the day's timings).
- Festival calendar: `categories` query parameter and per-entry `masa`,
  `tithi`, `rule`, `observance_window`,
  `end_date`, `sankranti` and `eclipse`.
- Muhurta: six more activities, `location`, `participants`,
  `max_windows_per_day`, `min_duration_minutes`; windows add `start_at`,
  `end_at`, `civil_date`, `panchanga_day`, `grade`, `reasons`, `cautions`.
- Divisional charts: `dignity`, `is_vargottama`, `house`, `houses`;
  nakshatra prediction: Tarabala cycles and `transit_nakshatras`.
- 208 more exported types.

### Fixed

- `PlanetNatureEntry.tattva` is `string | null` (null for Rahu and Ketu).

## 0.2.4 — 2026-09-05

### Changed

- License: the SDK is now MIT licensed (LICENSE file added; package.json
  previously pointed at a LICENSE file that did not exist). Use of the API
  itself remains governed by the Asterwise terms.
- Package description and keywords now state that the SDK is generated
  from the OpenAPI document, that positions are checked against NASA JPL
  Horizons (https://asterwise.com/accuracy/), and that an MCP server is
  available; README lead links the accuracy page; pricing URL fixed.
- No code changes.

## 0.2.3 — 2026-05-27

### Changed (cleanup — content provenance)

- SDK regenerated from post-F-130 asterwise-api OpenAPI.
  Generated files (src/sdk.gen.ts, src/types.gen.ts) no
  longer contain BPHS chapter citations, Phaladeepika /
  Robert Hand / classical text attributions in route
  descriptions or schema documentation.
- **Wire response shape changed (pitra-dosha endpoint):**
  `bphs_combinations_triggered` renamed to
  `combinations_triggered`; `bphs_combinations_count`
  renamed to `combinations_count`. Update any TypeScript
  code that reads these response fields.
- **Wire response shape changed:** `classical_source`,
  `classical_sources`, and `classical_note` fields removed
  from pitra-dosha, ghat-chakra, prediction, crystal, and
  sade-sati endpoint responses. Update any TypeScript code
  that reads these fields.

### Fixed

- README no longer claims "Classical accuracy" or "Classical
  BPHS source citations" — removed promotional language per
  asterwise-api/AUTHORING_RULES.md Rule 5 and Rule 2.
- `src/types/error_codes.ts` now regenerates correctly via
  `npm run generate` (previously deleted on every regen
  because openapi-ts overwrote files it didn't author).
  F-137/F-138 hardening.

## 0.2.2 — 2026-05-23

### Fixed

- **TypeScript nodenext compatibility**: published `.d.ts` files
  now include explicit `.js` extensions on all relative module
  specifiers. Previously, consumers with `moduleResolution:
  "nodenext"` + `skipLibCheck: false` (default for new TS
  projects) saw compile errors `TS2307` and `TS2834` when
  importing `asterwise`. Fixed at two levels:
  1. `openapi-ts.config.ts` sets `output.module.extension: ".js"`
     so the generator emits extension-correct sources.
  2. `fix-esm.mjs` now rewrites both `.js` and `.d.ts` files as
     a defense-in-depth safety net.
- **README domain table arithmetic**: the previous 8-row table
  double-counted matchmaking methods (5 inside AstrologyApi)
  and Western horoscope methods (4 inside WesternApi). Replaced
  with a disjoint 9-row partition that sums correctly to 117:
  Vedic 40, Matchmaking 5, Western 17, Horoscope 8, Numerology 24,
  KP+Lal Kitab 5, Tarot 9, Crystals & dreams 7, Utilities 2.

### Added

- `scripts/verify-nodenext.sh` — runs `tsc --strict --module
  nodenext` against the local `npm pack` output. Use after every
  regen or before publish to catch `.d.ts` extension regressions.
- `npm run verify:nodenext` script entry.

### Internal

- SDK regenerated from `https://api.asterwise.com/openapi-sdk.json`
  with the new module.extension config. No API surface changes —
  same 117 typed methods, same names, fully backward-compatible.

## 0.2.1 — 2026-05-23

### Docs

- World-class README rewrite, peer-SDK pattern
- Removed stale '59 of 117', 'Coverage gap', 'v0.1.4' language
- Updated to 'Vedic + Western + numerology + tarot + crystals + dreams' framing

### Metadata

- package.json description rewritten
- package.json keywords expanded from 8 to 13

### No code changes

- Docs-only patch. All 117 ops preserved. Upgrading from 0.2.0 is a
  no-op for code; useful for the corrected npm landing page metadata.

## 0.2.0 — 2026-05-22

### Added

- **58 new SDK operations** covering product domains absent from
  0.1.4: Western astrology (21 operations including natal, synastry,
  transits, returns, progressions, moon phase/calendar, biorhythm,
  horoscope by sun sign), Tarot (9 operations: card draws, spreads,
  suit references, card of the day), Numerology Pythagorean numbers
  and angel numbers (10 operations: expression_number,
  soul_urge_number, personality_number, maturity_number,
  balance_number, karmic_lessons, personal_cycles, angel_number,
  angel_today, angel_personal), Crystals (5 operations:
  crystals_list, crystal, crystals_by_planet, crystals_recommend,
  crystals_recommend_natal), Astrology gap-fills (11 operations:
  ayanamsha, ghat_chakra, nakshatra_prediction, panchanga_tamil,
  panchanga_festivals, pitra_dosha, planet_nature, puja_suggestions,
  rudraksha, varshaphal_harsha_bala, varshaphal_saham), Dreams
  (2 operations: dream_symbols, dream_symbol).

- **`./client` subpath export** in package.json's exports map.
  `import { createClient, createConfig } from 'asterwise/client'`
  is now a stable supported path. Closes F-74.

- **`createClient` and `createConfig` re-exported from the package
  root.** The README example
  `import { createClient, createConfig } from 'asterwise'`
  works out of the box. Closes F-43.

### Fixed

- **F-43**: createClient and createConfig were missing from the
  package entry in 0.1.4; the published README example caused
  `ReferenceError` at runtime. Now exported from `src/index.ts`.

- **F-36**: package-lock.json was at 0.1.3 while package.json was
  at 0.1.4 in the previous release. Both are now synced at 0.2.0.

### Changed

- **No breaking changes** for asterwise@0.1.4 consumers. All 59
  existing SDK method names preserved exactly per the curated
  contract in asterwise-api `_SDK_OPERATION_ID_MAP`. Existing
  calls (natalChart, dasha, numerologyProfile, horoscopeDaily,
  etc.) continue to work unchanged.

### Internal

- SDK is regenerated from `https://api.asterwise.com/openapi-sdk.json`
  via the in-repo `npm run generate` pipeline (introduced in 0.1.x
  era, hardened in Session 3 of REFINE_PLAN_2026_05.md).
- The SDK contract that governs operation surface and naming is
  documented in asterwise-api `_docs/SDK_CONTRACT.md`.
- CI guard in asterwise-api makes drift between platform and SDK
  contract mechanically impossible going forward.

## 0.1.4 — 2026-Q1

Initial public release. 59 curated operations.
