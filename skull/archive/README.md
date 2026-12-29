# Can skull shape tell us if one race is more intelligent than another?

Vazyprod · 90 seconds · English · Content note for photographs of human remains, enslavement and historical racism.

The opening asks a question. The film first examines the assumptions behind phrenology and racial craniometry, then tests what the measurements can show. It closes with how proslavery advocates in the United States used Samuel Morton’s work to defend white supremacy. Skull shape cannot establish a racial ranking of intelligence.

The enslaver and the two people he looks down on are fictional, as is their encounter. Gall's map of mental faculties is represented by a schematic model. The seeds, lead shot and cylinder illustrate a measurement of volume. They do not reconstruct an actual experiment or an intelligence test.

## Photography

These are two examples from scientific collections. Neither represents a racial type, and neither is presented as an object examined by Gall or Morton. The photographs were converted to grayscale for this documentary. The sources identify the objects and do not endorse the historical racial theories.

- 31.12–35.52 s. [Hofmeyr, South Africa](https://humanorigins.si.edu/evidence/human-fossils/fossils/hofmeyr), James Di Loreto and Donald H. Hurlbert, Smithsonian Institution, Human Origins Program. [Research context](https://www.mpg.de/research/hofmeyr-skull-supports-out-of-africa-theory). Smithsonian photograph credited to its creators, no open license asserted.
- 45.68–57.46 s. [Déformation Péruvienne MHNT Noir](https://commons.wikimedia.org/wiki/File:D%C3%A9formation_P%C3%A9ruvienne_MHNT_Noir.jpg), Didier Descouens, Muséum de Toulouse, Proto-Nazca, Peru. Original and grayscale adaptation licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Sources

- [University of Groningen, Phrenology](https://research.rug.nl/en/publications/phrenology/)
- [Phrenology and racial hierarchies](https://ethos.lps.library.cmu.edu/article/id/482/)
- [Penn Today on Morton, seeds and lead shot](https://penntoday.upenn.edu/news/new-take-on-infamous-Morton-skulls)
- [Penn Museum on the use of Morton's work to justify slavery](https://www.penn.museum/sites/expedition/when-museums-tackle-tough-topics/)
- [Penn & Slavery Project, Racial Rhetoric](https://pennandslaveryproject.archives.upenn.edu/2025/07/03/racial-rhetoric/)
- [AABA statement on race and racism](https://bioanth.org/about/aaba-statement-on-race-racism/)
- [Pre-Columbian cranial modification](https://pubmed.ncbi.nlm.nih.gov/15122550/)

## Project

Open index.html in a WebGL browser for the real-time preview. The player follows voice.m4a, a mix of the earlier ElevenLabs narration, new Sound narration, score and effects. The rendered MP4 uses ASS captions and a gradient matte. The final question appears at 84.32 seconds and the answer at 88.82 seconds.

Power.blend contains character assets and animation previews. Run Power.py only in a fresh Blender session because it resets the scene and regenerates Power.blend and cast.js. The performance, props, lighting and cameras use Three.js in core.js and play.js. The MIT license for Three.js is in LICENSE.

Run bash render.sh then bash finish.sh on Linux with Node.js, Python 3, g++, FFmpeg with libass, libx264 and Barlow Condensed. offline.cjs evaluates the animated Three.js meshes. draw.cpp rasterizes them at 1080 × 1920 and 24 fps. The final composition uses grade and titles.py. MP4 files are written one directory above the source.
