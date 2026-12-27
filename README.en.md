<p align="center">
  <a href="https://aliens32.github.io/game-art-atlas/"><img width="100%" src=".github/assets/cover.jpg" alt="绘境 · Game Art Atlas — Firewatch, GRIS, TUNIC, Hollow Knight"></a>
</p>

<p align="center"><strong>Study how games look and turn visual references into art direction for your own game.</strong></p>
<p align="center">
  <a href="https://aliens32.github.io/game-art-atlas/"><b>Explore the atlas</b></a> · <a href="https://aliens32.github.io/game-art-atlas/#games">Games</a> · <a href="https://aliens32.github.io/game-art-atlas/#work">Prompt workshop</a> · <a href="https://github.com/ALIENS32/game-art-atlas/issues/new/choose">Give feedback</a> · <a href="README.md">简体中文</a>
</p>

<p align="center">120 art styles · 480 games · 1,440 reference images · 240 development prompts</p>

<p align="center">
  <a href="LICENSE"><img src=".github/assets/code-license.svg" alt="Code · MIT"></a>
  <a href="LICENSE-CONTENT"><img src=".github/assets/content-license.svg" alt="Original content · CC BY 4.0"></a>
</p>

## What makes a game instantly recognizable?

In *Firewatch*, distant trees lose their edges in the sunset. In *Hollow Knight*, a white mask stands out in a dark forest. Both scenes answer the same question. Where should the player look first?

**Game Art Atlas** is a visual reference library for artists and game developers. Compare screenshots, sample colors, annotate details and turn your observations into a brief for an AI coding assistant. The website and its generated prompts are in Simplified Chinese.

## Style gallery

Select a frame to compare four games, twelve screenshots and a breakdown of the style.

<table>
  <tr>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/1"><img src="thumbs/01B.webp" width="100%" alt="GRIS · Watercolor"><br><strong>Watercolor</strong></a><br><sub>GRIS</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/2"><img src="thumbs/05A.webp" width="100%" alt="Firewatch · Poster landscapes"><br><strong>Poster landscapes</strong></a><br><sub>Firewatch</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/3"><img src="thumbs/07A.webp" width="100%" alt="Hollow Knight · Luminous forests"><br><strong>Luminous forests</strong></a><br><sub>Hollow Knight</sub></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/6"><img src="thumbs/13A.webp" width="100%" alt="Hyper Light Drifter · Dark pixel art"><br><strong>Dark pixel art</strong></a><br><sub>Hyper Light Drifter</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/9"><img src="thumbs/22A.webp" width="100%" alt="TUNIC · Miniature geometry"><br><strong>Miniature geometry</strong></a><br><sub>TUNIC</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/23"><img src="thumbs/30A.webp" width="100%" alt="The Rewinder · Ink and wash"><br><strong>Ink and wash</strong></a><br><sub>The Rewinder</sub></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/10"><img src="thumbs/26B.webp" width="100%" alt="Pentiment · Print and parchment"><br><strong>Print and parchment</strong></a><br><sub>Pentiment</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/13"><img src="thumbs/32A.webp" width="100%" alt="Metaphor: ReFantazio · Collage typography"><br><strong>Collage typography</strong></a><br><sub>Metaphor: ReFantazio</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/15"><img src="thumbs/36B.webp" width="100%" alt="Return of the Obra Dinn · Monochrome archives"><br><strong>Monochrome archives</strong></a><br><sub>Return of the Obra Dinn</sub></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/21"><img src="thumbs/85A.webp" width="100%" alt="Tiny Glade · Pastoral dioramas"><br><strong>Pastoral dioramas</strong></a><br><sub>Tiny Glade</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/24"><img src="thumbs/94A.webp" width="100%" alt="Mini Motorways · Minimal networks"><br><strong>Minimal networks</strong></a><br><sub>Mini Motorways</sub></td>
    <td width="33%" align="center"><a href="https://aliens32.github.io/game-art-atlas/#style/99"><img src="thumbs/395B.webp" width="100%" alt="Manifold Garden · Impossible spaces"><br><strong>Impossible spaces</strong></a><br><sub>Manifold Garden</sub></td>
  </tr>
</table>

[Browse all 120 styles →](https://aliens32.github.io/game-art-atlas/)

## From a screenshot to a development brief

**How would you guide a player through a valley without arrows?** Open [Poster landscapes](https://aliens32.github.io/game-art-atlas/#style/2) and look at the sunset in *Firewatch*. Nearby trunks form sharp silhouettes. The trees closest to the sun merge into broad shapes, leaving a bright opening that draws the eye.

[![Find Firewatch, save the palette and composition, and prepare a Godot prompt](.github/assets/workflow.gif)](https://aliens32.github.io/game-art-atlas/#work/2)

To try this in an original exploration game, give each color a job.

| Silhouette | Valley shade | Ridge | Sky | Landmark |
| :---: | :---: | :---: | :---: | :---: |
| `#192339` | `#63374A` | `#C45C40` | `#F1A04D` | `#FFE3AF` |

Choose Godot in the [workshop](https://aliens32.github.io/game-art-atlas/#work/2) and describe your controls and camera. Here is a short example in English.

> Build a playable side-view valley in Godot. The player rides a sail through a mountain pass and chooses between two paths by spotting a distant wind vane.
>
> Separate the woods into three to five layers. Silhouette nearby trunks and let distant ridges fade toward the sky color. Curve the trail toward the vane. Give it one bright panel that breaks the ridge line. Move the foreground faster than the distant hills as the camera pans.
>
> Hide navigation arrows and view the scene at a quarter of its size. Can you still pick out the character, the trail and the vane? If the vane disappears, adjust the values behind it first.

Choose **从零开发** to start a game with a sample mechanic or **改造已有游戏** to define what can change in an existing project. Copy the entire brief or download individual stages as Markdown. Run the instructions in your coding assistant.

## Eight ways to read a frame

| Lens | Question |
| --- | --- |
| Camera and composition | How much room can the player see ahead? |
| Shape and silhouette | Can you tell allies from enemies without color? |
| Color and lighting | Where does the brightest area draw your eye? |
| Material and brushwork | Which surfaces need detail and which can stay flat? |
| Depth | Can you distinguish a playable path from distant scenery? |
| Character design | What keeps the hero visible against changing backgrounds? |
| Interface and type | Which shapes in the inventory echo objects in the world? |
| Motion and feedback | Which moment between a warning and a hit needs the most clarity? |

**Find references.** Open 交叉筛选 and combine 科幻 (science fiction), 偏冷 (cool tones) and 界面 (interface). Open a screenshot to copy sampled colors, or use the style page for a suggested palette organized by purpose.

**Build a collection.** Use the arrow keys to browse and `F` to save a frame. Add tags and notes. Collections and project settings stay in your browser. To transfer saved frames and notes, export a ZIP from [Favorites](https://aliens32.github.io/game-art-atlas/#saved) and import the extracted `收藏.json` on the other device.

<details>
<summary>View screenshots of the atlas, style analysis and workshop</summary>

[![Atlas home](.github/assets/atlas.jpg)](https://aliens32.github.io/game-art-atlas/)

[![Poster landscapes](.github/assets/style.jpg)](https://aliens32.github.io/game-art-atlas/#style/2)

[![Godot prompt](.github/assets/workshop.jpg)](https://aliens32.github.io/game-art-atlas/#work/2)

</details>

## Run locally

The site is static. You only need Git and Python 3 to preview it locally.

~~~sh
git clone https://github.com/ALIENS32/game-art-atlas.git
cd game-art-atlas
python -m http.server 8000 --bind 127.0.0.1
~~~

Open [the local atlas](http://127.0.0.1:8000/).

## Contribute

Suggest a game with an official source and a detail worth studying. For corrections, include the screenshot code or style link.

[Suggest a game](https://github.com/ALIENS32/game-art-atlas/issues/new?template=game.yml) · [Report an issue](https://github.com/ALIENS32/game-art-atlas/issues/new?template=report.yml) · [Contributing](CONTRIBUTING.md)

## Licenses

The website code is available under [MIT](LICENSE). Original art analysis and development prompts are available under [CC BY 4.0](LICENSE-CONTENT).

The Game Art Atlas brand and logo, game screenshots and third-party artwork are excluded from both licenses. Each screenshot links to its source and Steam store page. See [licensing details and an example credit](NOTICE.md#english).
