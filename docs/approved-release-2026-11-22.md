# Approved vehicle release — 22 November 2026

User approved the Valkyrie, Revuelto and 918 drawings and Huayra BC/T.50s performance corrections. Both track editions now contain the approved versions. The next three redraws (Taycan, Evija and Nevera) remain outside the repository pending review.

LFA and XJ220 follow Roadster 2 in that order; the relative order of all other cars is unchanged. XJ220 now exposes the existing Online Race lobby action.

Loading no longer prefetches every simulator. Selected car, navigation context and circuit catalog fetch concurrently. Track 2.0's online catalog uses reversible numeric deltas and gzip, reducing its script from 23.33 MB to 6.09 MB. The complete original route data is decoded before driving; there is no simplification or geometry streaming.

Assist performs a bounded reverse-and-forward recovery after a low-speed fence collision. Candidate paths sweep the car footprint against fences and nearby cars. Brake or steering input cancels recovery. Normal assist remains steering-only; its racing line avoids pit entry. The recovery does not reset damage. Existing manual pit operation remains available.

Validation (all audio output muted):

- Chromium and WebKit: homepage ordering; no idle simulator prefetch; approved 918 initializes and engine-cover buttons work. Chromium: XJ220 Online Race opens. Separate WebKit check: Revuelto engine-cover buttons work.
- Physical Silverstone wall impacts, left and right, Real Mode on/off: reverse is selected, followed by forward recovery. Real Mode damage remains.
- Silverstone, Monaco and Suzuka pit-entry checks: assist makes forward progress without entering pits, including with pit service armed; idle assist throttle remains zero.
- Full and LITE offline garages: no network required; all embedded simulator source bytes match current sources; approved artwork and worlds initialize.
- 135 individual offline downloads: source hashes, artifact hashes, smallest of supported lossless candidates, all under 20 MB (largest about 3.46 MB).
- Private generator rebuilt from approved sources. Full offline garage about 13.2 MB; LITE about 8.0 MB. Compression retains drawings, synthesis, controls and geometry.

Build sources: tools/approved-art/build.mjs, tools/performance/build.mjs, tools/driving/recovery.js, tools/tracks2/pack-online.mjs. Regression checks: tests/approved-release and tools/offline/check-individual.mjs.
