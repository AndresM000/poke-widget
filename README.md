# Pokémon Sprite Widget

A custom iOS Home Screen widget built with [Scriptable](https://scriptable.app/)
that displays pixel-art Pokémon sprites scattered across a gradient background.

## Features
- Pulls official Pokémon sprites from the PokéAPI sprite repository
- Configurable roster — pick any Pokémon by National Dex number
- Anti-overlap placement logic so sprites spread evenly across the canvas
- Customizable gradient background, sprite size, and count

## How it works
The script uses Scriptable's `DrawContext` to render a gradient background, then
downloads and places each sprite. A distance-check algorithm ensures sprites
don't cluster together.

## Setup
1. Install [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) (free)
2. Create a new script and paste in `poke-widget.js`
3. Add a medium Scriptable widget to your Home Screen and select this script

## Configuration
Edit the CONFIG block at the top of the script:
- `POKEMON` — array of National Dex numbers
- `SPRITE_COUNT` — how many sprites to display
- `SPRITE_SIZE` — sprite size in pixels
- `BG_TOP` / `BG_BOTTOM` — gradient colors

## Credits
Sprites via [PokéAPI](https://pokeapi.co/). Pokémon © Nintendo/Game Freak.
