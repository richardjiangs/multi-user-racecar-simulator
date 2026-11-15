# Jaguar XJ220, simulator

Original code-drawn SVG and canvas work. No reference photographs are bundled.

- Jaguar Cars, 1992 Flying Visit press pack, scanned pages 2–3: JV6 3.5 L twin-turbo V6; 542 bhp / 404 kW at 7200 rpm; 642 Nm at 4500 rpm; five-speed FF Developments manual, ratios 3.00 / 1.95 / 1.42 / 1.09 / .85; AP Racing brakes; Speedline wheels; 255/45 ZR17 and 345/35 ZR18 Bridgestone Expedia tyres; Cd .36; 1470 kg. https://jaguarclubrussia.com/images/katalog/1990/JaguarXJ220/DocJaguarXJ220/1992-Press-pack-Flying-Visit-series.PDF
- Jaguar FIA homologation GT2-001, centre-rear longitudinal V6, Garrett T3 turbos, rear drive, 3.364 final drive, mechanical rack-and-pinion. Homologation includes competition-specific items; road-car photographs take precedence for cabin/body. https://historicdb.fia.com/sites/default/files/car_attachment/1601080801/homologation_form_number_1_group_gt2.pdf
- Original production car 220737, RM Sotheby's London 2023 photography: Spa Silver / Smoke Grey, Nardi three-spoke steering wheel, 220 mph outer / km/h inner speedometer, 8000 rpm tachometer, oil instruments to the left, volts/clock/boost/coolant instruments in the right door, three rotary climate dials, Alpine stereo. Detailed photographs also show the twin aluminium plenums, X-braces and braided plumbing. https://rmsothebys.com/auctions/lf23/lots/r0026-1993-jaguar-xj220/
- Jaguar Heritage production history. https://www.jaguarheritage.com/vehicle-collection/1992-jaguar-xj220-production-car/

341 km/h is a conservative simulation target; tyre effective rolling radius, redline limit, drag/traction interpolation and brake response are model approximations. The gearbox ratios, main engine specifications and original appearance are grounded in the above documents.

Audio is a distinct JV6 synthesis, not a recording: six firing pulses per four-stroke cycle, separated three-cylinder banks, pressure-pulse harmonics, turbo spool, load-dependent exhaust filtering. No guessed recording claim. All tests connect real AudioContexts through a zero-gain hardware output; numerical audio checks use OfflineAudioContext only.

Type A driving layout follows the established Chiron proportions: fascia starts around 70% of viewport height, wheel centre around 97%. Cockpit view has the full detailed cabin. Instrument needles follow live speed, RPM, pressure, temperature and boost. Climate, fan, hazards, ignition, headlamps, wipers, stereo, seat belt, doors and clamshell controls are connected.
