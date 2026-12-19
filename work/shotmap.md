# Shotmap — KMQ reels

Zoom rule: final pixel scale = cover-scale × zoom ≤ 1.0 (never above native size).
- 4K (2160 wide): cover-scale in 1080 frame = 0.5 → zoom ≤ 2.0.
- 1584 wide: 0.682 → zoom ≤ 1.47.
- 1080 wide: zoom stays 1.0.

Rotation is applied. Intermediates are in `public/media/` (H.264 crf 10, all-intra, bt709, native size and fps).

## Final usage (what the rendered reels actually use)

The "Place" columns in the tables below are the first plan. The final cut is the one listed here (the source of truth is `src/reels/*.ts`).

### Matte (Yukon), 26.5s
| Time (s) | Scene | Shots | Plates |
|---|---|---|---|
| 0–2.12 | HexReveal | 5108 (fade from black) → 5123 | CSRT tracked patch (both) |
| 2.12–4.75 | Orbit | 5122 → 5121 → 5119 → 5109 | 5122/5121/5119 tracked; 5109 has no plate |
| 4.75–8.55 | HexCluster | main 5125, then 5126 (anchored to the top so the plate stays out); cells 5107 (headlight, zoom 2.2 = 1.0 native), 5106, 5105 | out of frame |
| 8.55–16.95 | OfferStage | IMG_3674.jpg Ken Burns | static patch + blur on reflected plate |
| 16.95–20.45 | SplitStack | 5060 (film install), wheel.mp4 (wheels), 5101 (landscape, headlight/side band) | none in the band windows |
| 20.45–26.5 | LogoCTA | 3D logo, matte finish | — |

### Gloss (Lexus), 31.0s (VO at natural speed)
| Time (s) | Scene | Shots (all HLG→SDR, rate 0.85 unless noted) | Plates/faces |
|---|---|---|---|
| 0–2.28 | HexReveal | 3341 squeegee (fade from black) → 3338 water spray | none visible |
| 2.28–5.04 | Orbit | photos 3360 → 3363 → 3365 (rear) → 3344 hood | static patches; face in 3363 blurred |
| 5.04–7.8 | HeroFull | 3342 hood film with water | none |
| 7.8–12.95 | SplitStack | 3337 water (rate 1.0), 3343 squeegee, 3344 later section, tighter crop | none |
| 12.95–21.44 | OfferStage | photo 3359 Ken Burns | static patch |
| 21.44–24.85 | HexCluster | main 3340 (crop keeps the bystander at the right edge out); cells 3339 polisher, 3331 cover removal, 3333 roof film | none |
| 24.85–31.0 | LogoCTA | 3D logo, gloss/clearcoat finish | — |

Not used: 3358 (plate through the whole clip), 3346 (people's legs), 3335, 3366, 3357, the edited reel copy. Interior / nano footage: none exists in either folder.

## Yukon (matte), all SDR bt709

| File | Native / fps / dur | Description | Best section (s) | Max zoom (full frame) | Place in matte reel | Final zoom = scale × frame |
|---|---|---|---|---|---|---|
| IMG_5108 | 1584x2816 / 60 / 1.12 | Hood/grille push, headlight close-up | 0–0.69 (plate from f30 → tracked) | 1.47 | S1 hook (0–1.36s, 50%, fade from black) | 0.682×1.06 = 0.72 on 1080x1920 |
| IMG_5123 | 2160x3840 / 59.94 / 1.50 | Close-up → wide pullback, front 3/4 | 0–0.75 (plate from f26 → tracked) | 2.0 | S1 HexReveal (1.36–2.8s, 50%) | 0.5×1.10 = 0.55 |
| IMG_5109 | 1584x2816 / 60 / 1.38 | Front 3/4 reveal, headlight | 0–0.97 and 0.55–1.33 | 1.47 | S2 HeroFull (2.8–4.75s, 50%); S5 band 3 (different crop, 1080x640) | 0.682×1.08 = 0.74; band 0.682 |
| IMG_5125 | 2160x3840 / 59.94 / 0.93 | Hood from above, soft hex reflections (best matte proof) | 0–0.77 | 2.0 | S3 main hex 940x814 (4.75–6.28s) | 0.435×1.1 = 0.48 |
| IMG_5126 | 2160x3840 / 59.94 / 1.24 | Hood top + grille; plate at bottom 6% | 0–1.13 | 2.0 | S3 main hex (6.28–8.55s): crop window y 0.26–0.74 hides plate | 0.435×1.15 = 0.50 |
| IMG_5107 | 1584x2816 / 60 / 0.70 | Front 3/4 with hex roof reflections | 0–0.65 | 1.47 | S3 cell (headlight crop, 336x291 hex) | 0.212×2.2 = 0.47 |
| wheel.mp4 (6A67…MP4) | 1080x1920 / 30 / 8.0 | Worker detailing wheel | 3.0–4.2 | 1.0 | S3 cell (rate 1.0, 30fps so no slow-mo) | 0.311×1.0 = 0.31 |
| IMG_5105 | 1584x2816 / 60 / 1.87 | Taillight close-up (plate in last frames) | 0–1.2 | 1.47 | S3 cell | 0.212×1.08 = 0.23 |
| IMG_5106 | 1584x2816 / 60 / 2.0 | Hood/front pass | 0–1.75 | 1.47 | S5 band 1 | 0.682×1.06 = 0.72 |
| IMG_5060 | 1080x1920 / 30 / 14.6 | PPF film installed on tailgate (soapy water) | 6.0–9.5 | 1.0 | S5 band 2 (rate 1.0) | 1.0 |
| IMG_3674.jpg | 4284x5712 photo | Front 3/4 full car, plate visible | — | — | S4 OfferStage bg, Ken Burns 1.0→1.07; static navy plate patch + blur on a reflected plate in the ceiling glass | 0.336×1.07 = 0.36 |
| IMG_5121 | 2160x3840 / 59.94 / 0.88 | Rear 3/4 side; plate visible throughout | — | 2.0 | Not used in matte (plate everywhere; reserve) | — |
| IMG_5122, 5124 | 2160x3840 / 0.95 | Wide front 3/4, plate (5124 also people) | — | 2.0 | Not used | — |
| IMG_5112, 5116, 5117, 5118, 5119 | various | Rear shots with plate 4829 | — | — | Not used | — |
| IMG_5120 | 2160x3840 / 0.38 | Rear 3/4 | — | — | Not used (too short) | — |
| IMG_5101 | 2816x1584 landscape | Landscape clip | — | — | Excluded (landscape) | — |
| Photos 3673–3677, 5127–5135 | 3024x4032 / 4284x5712 | Full-car stills (plates; some with PPF boxes) | — | — | Reserve only | — |

## Lexus (gloss), HEVC HLG bt2020: needs tone mapping to SDR, slow-mo no slower than 85%

| File | Native | Description | Place (planned) |
|---|---|---|---|
| 3338 (4K) | 2160x3840, 5.0s | Water on hood/front with Lexus logo | Hook / proof |
| 3341, 3343, 3344 (4K) | 2160x3840 | Squeegee on hood, sharp hex reflections, final shine | Proof (SplitStack) |
| 3342 (4K) | 2160x3840, 9.8s | Hood film with water | Proof / value |
| 3340 (4K) | 2160x3840, 9.1s | Squeegee with hands | Value |
| 3337, 3336 (1080) | 1080x1920 | Water on fender/headlight; 3336 has a person in the background → crop | Cells |
| 3339 (1080) | 1080x1920 | Polisher | Cell |
| Photos 3359–3364 | 4284x5712 | Glossy front 3/4; 3363 is the hood with hex reflections | Reveal / offer bg (plate patch) |
| 3330–3333 | 1080x1920 | Paper/protective cover removal (3332 shows plate) | Optional |
| 3335 | 1080x1920 | Side spray, people and stickers | Exclude |
| 3346 | 1080x1920 | Bumper film, bottle | Optional |
| 3356, 3358 | 4K | Front with plate | Needs tracking or exclude |
| 3357 | 4K | Junk | Exclude |
| 3366 | 4K, 26.6s | Delivery outside, other cars | Exclude (other cars' plates) |
| copy_6C0800B3…mov | 1080x1820 | Already-edited reel | Exclude |
