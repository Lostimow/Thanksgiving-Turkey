# Thanksgiving Turkey in pixel art

<p align="center">
  <img src="assets/preview.png" alt="Thanksgiving turkey pixel art with warm autumn colors" width="480">
</p>

A little Thanksgiving turkey brought to life with HTML, CSS and vanilla JavaScript. Built entirely in code, without using images, canvas, SVG, frameworks or external dependencies to render the artwork.

## Features

- 34 × 36 pixel art grid (1,224 cells).
- 13-color palette inspired by autumn, including the background.
- Fully responsive artwork centered in the viewport.
- Crisp pixel edges using hard-stop CSS linear gradients.
- No image assets required to render the artwork.
- No external libraries, frameworks, build tools or installation required.
- Works offline when opened locally.

## How it works

The artwork is stored as an array of 36 strings, each containing 34 characters. Every character maps to a named CSS color in the palette.

JavaScript walks through each row and merges consecutive pixels of the same color into gradient stops and each row is rendered as a single HTML element with a CSS `linear-gradient()` background. This keeps the markup lightweight: only 36 row elements are needed instead of one element for every pixel.

CSS custom properties define the palette, while `em` units and viewport-relative sizing keep the artwork proportional across screen sizes. Where supported, CSS `round()` aligns the pixel size to whole CSS pixels for crisp edges.
