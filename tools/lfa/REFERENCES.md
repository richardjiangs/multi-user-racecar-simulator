# Lexus LFA — production V10 model

This simulator uses the 2010–2012 production LFA, not the later electric concept or Nürburgring package.

## Primary references

- [Lexus original production announcement and technical specifications](https://media.lexus.co.uk/lexus-lfa/): engine, dimensions, weight, gearing, countergear, tyres, active spoiler, ASG modes, and motorised instrument ring.
- [Lexus factory interior photographs](https://media.lexus.co.uk/images/lfa-interior/): red leather/carbon steering wheel, starter and information switches, cylindrical vent crossbar, aluminium console, Remote Touch, engine bay and acoustic intake chamber.
- [Lexus factory exterior photographs](https://media.lexus.co.uk/images/lfa-exterior/): side proportions, rear shoulder duct, lower side opening, Y-spoke BBS wheels, LED rear lamps and active rear spoiler.
- [Lexus — Sounds Spectacular](https://media.lexus.co.uk/sounds-spectacular/): exhaust bypass above 3,000 rpm, intake resonance and cabin sound channels.

## Implementation and limits

The artwork is original SVG and canvas geometry, with a strict side elevation. The Type A dashboard uses the same approximately 70% screen-height upper edge as the existing Chiron treatment. The cockpit panel exposes the full console and seats. Live instrumentation uses simulator state; the ring can slide to reveal lap information.

The 4,805 cc V10 is rated at 412 kW / 552 bhp at 8,700 rpm and 480 Nm at 6,800 rpm. The model includes the published 1.259 countergear along with the 3.417 final drive and six gear ratios. Intermediate torque points and frontal area are simulation estimates; the 3.7 s acceleration figure is a reference target, not a claim of measured simulator certification. Naturally aspirated torque replaces the donor's turbo boost factor.

The audio is synthesis, not a recording: ten even-spaced combustion events per 720 degrees, a 5th crank-order intake fundamental, tuned resonant bands and a load/rpm-sensitive exhaust bypass. No turbo whistle or generic crackle is used. Audio checks render to memory while all browser hardware output stays muted.

Both track editions, maps and controls use the existing shared simulator. Silverstone, steering assist off and the grey track-outline map are the initial settings. The homepage uses the photograph supplied by the user. The driving model represents the standard V10 LFA.
