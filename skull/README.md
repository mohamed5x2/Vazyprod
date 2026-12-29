# A Skull Can’t Rank a Mind

A 90-second English educational Short from Vazyprod. Contains photographs of human remains, racial pseudoscience in historical context, and a fictional depiction of enslavement. The opening question asks whether skull shape can reveal that one race is more intelligent than another. The answer is no.

## What the audience sees

The white enslaver on the platform and the two people below him are fictional adults. The encounter illustrates the abuse of power. It is not a reenactment of a documented meeting or a claim that either group has a distinctive skull. The painted bust illustrates a discredited method. Its panels are schematic. The cylinder demonstrates the volume of material used in craniometry. The skull model is stylized. Neither the bust nor the model is a portrait or a scientific reconstruction.

The two photo sections identify locations rather than racial categories. Neither photograph is attributed to the historical collections of Gall or Morton. The example from Peru illustrates the importance of cultural context. The specific cause of a given individual's skull shape cannot be diagnosed from a museum photograph. The schoolbooks behind a lock illustrate an obstacle to education.

## Photographs and reuse

The following unaltered photographs are reproduced at display size with separate title and credit overlays. The original licenses apply to the photographs. No endorsement is implied.

- eg.jpg — David Holt, [Skull of Khety](https://commons.wikimedia.org/wiki/File:Skull_of_Khety.jpg), Asyut, Egypt. [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
- gallery.jpg — Marcin Tlustochowicz, [ParacasSkullsIcaMuseum](https://commons.wikimedia.org/wiki/File:ParacasSkullsIcaMuseum.jpg), Museo Regional de Ica, Peru. [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- pe.jpg — Marcin Tlustochowicz, square crop by Victuallers, [ParacasSkullsIcaMuseumOne](https://commons.wikimedia.org/wiki/File:ParacasSkullsIcaMuseumOne.jpg). [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

## Research

- [University of Groningen, Phrenology](https://research.rug.nl/en/publications/phrenology/) on Gall’s proposal.
- [History of phrenology and racial hierarchies](https://ethos.lps.library.cmu.edu/article/id/482/).
- [An empirical, 21st century evaluation of phrenology](https://doi.org/10.1101/243089).
- [University of Pennsylvania on Morton, his collection and his interpretation of measurements](https://penntoday.upenn.edu/news/new-take-on-infamous-Morton-skulls).
- [AABA statement on race and racism](https://bioanth.org/about/aaba-statement-on-race-racism/).
- [Andean and coastal pre-Columbian cranial modification](https://pubmed.ncbi.nlm.nih.gov/15122550/).

## Playback and editing

Open index.html in a WebGL browser. Its clock follows voice.m4a, the final English ElevenLabs George narration, effects and backing audio mix. The browser preview uses native fonts. The MP4 uses the timed ASS track, a gradient matte and a separate end card.

Power.blend contains the Blender character assets and pose previews. Run Power.py in a fresh Blender 4.3 session only to regenerate them. It clears the current scene and writes Power.blend and cast.js in the working directory. core.js controls the expressions. play.js builds and animates the stage, props, cameras, laboratory and books with Three.js, distributed under the MIT license in LICENSE.

To render locally on Linux, run bash render.sh then bash finish.sh here. Requires Node.js, Python 3, g++, FFmpeg with libass, libx264 and Barlow Condensed. offline.cjs evaluates the Three.js scene at 24 frames per second. draw.cpp rasterizes its animated meshes at 1080 × 1920. The timed photos, credits and captions are applied by finish.sh. Outputs are written one directory above. Keep the credits with the film.
