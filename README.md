# Blow out the candles

Website 01 of 30 by Paul Borlovan.

A page lit by five candles. Blow into your mic: the flames lean away, go out one by one, and the smoke writes a message. Tap to light them again.

**Live:** https://paulborlovan-bb.github.io/candles/

**Send your own:** press "Send your own candles", type a message, copy the link. Whoever opens it blows out the candles and the smoke writes your words. The message lives only in the link (after the `#`), so nothing is stored anywhere.

## How it works
- One HTML page with a real 3D scene in [Three.js](https://threejs.org) (included in `vendor/`, MIT licence). No build step.
- A warm, calm room in daylight: a seamless sweep, travertine plinths, soft window light, ivory pillar candles of different sizes with drips. The tops of the candles glow when they burn.
- Real candle flames, drawn in a shader: a blue base, a dark zone at the wick, a white-yellow core and orange tips that flicker. Each flame lights its candle.
- The mic level comes from the Web Audio API (an analyser node, loudness only). The sound never leaves the browser and nothing is recorded.
- Each flame has its own strength. A soft breath bends them; a strong one puts them out, the weakest first.
- The words are sampled from text drawn off screen. Each smoke grain gets a point in a letter and is pulled there by a spring.
- No mic? Hold the space bar or the screen.

Keys: `H` hides the text and buttons, `R` lights the candles again, `D` shows the mic meter.

## Use it
Free to use and change (MIT licence). Run it locally with `node serve.mjs` and open http://localhost:8797 (the mic needs https or localhost).

![Candles lit](preview/desktop-lit.jpg)
![The smoke writes the words](preview/desktop-smoke-words.jpg)
![On a phone, with your own words](preview/phone-smoke-words.jpg)
