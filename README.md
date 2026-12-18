# Awesome Indie Creator Tools

A structured, verified directory of tools for indie creators and independent game developers — organized by workflow, not by hype. Every entry is data (`data/tools.json`), checked by CI, with pricing model, platforms, the problem it solves, who it fits, and the date it was last verified.

## How to use this list

- **Pick by workflow stage**: making the thing, captioning it, writing it, publishing it, measuring it, or giving your agent skills.
- **Prefer open-source / free tier first** unless a paid tool clearly saves you a weekend.
- **Check the Verified date** and the official source before committing; pricing and terms change.
- Search locally: `node tools/search.mjs subtitle`, `node tools/search.mjs --category distribution --pricing revenue-share`

## Inclusion criteria

A tool is listed only if it: actually works today; has an official site or repository (not a pure ad/landing page); is open-source or has a usable free tier, or is a major distribution channel; and solves a concrete creator workflow problem. Excluded: engagement-farming, policy-evading or scraping-abuse tools, vaporware, and link farms. Descriptions are original one-liners, not copied marketing copy. Unknown pricing is marked `unknown`, never guessed.

## Tools

<!-- TOOLS:START -->
### Make games

| Tool | Pricing | Platforms | Solves | Best for | Verified |
|---|---|---|---|---|---|
| [Godot Engine](https://godotengine.org/) | open-source | Windows, macOS, Linux, Web | Build 2D/3D games in one editor and export to web and desktop without royalties. | Indie devs who want a full engine, not just a library | 2026-12-17 |
| [Phaser](https://phaser.io/) | open-source | Web | Ship 2D browser games fast with scenes, physics, input and tilemaps built in. | JS/TS developers making HTML5 games | 2026-12-17 |
| [GDevelop](https://gdevelop.io/) | freemium | Windows, macOS, Linux, Web | Make 2D games with visual events instead of code, then export to web and stores. | Beginners and no-code creators | 2026-12-17 |
| [Defold](https://defold.com/) | free | Windows, macOS, Linux, Web | Keep web/mobile game builds tiny with a Lua engine built for small downloads. | Casual and portal game developers | 2026-12-17 |
| [PixiJS](https://pixijs.com) | open-source | Web | Render fast 2D WebGL graphics when you want to build your own game layer. | Web developers who need rendering, not a full engine | 2026-12-17 |
| [Three.js](https://threejs.org) | open-source | Web | Add 3D scenes to the browser without writing raw WebGL. | Web developers making 3D games or showcases | 2026-12-17 |
| [PlayCanvas](https://playcanvas.com) | freemium | Web | Edit and publish 3D web games from a browser-based editor. | Teams that want cloud editing for 3D web projects | 2026-12-17 |
| [Construct](https://www.construct.net/) | freemium | Web | Prototype 2D games quickly with event sheets in the browser. | Non-programmers and rapid prototypers | 2026-12-17 |

### Video & captions

| Tool | Pricing | Platforms | Solves | Best for | Verified |
|---|---|---|---|---|---|
| [Shotcut](https://shotcut.org/) | open-source | Windows, macOS, Linux | Edit vertical short videos and generate speech-to-text subtitles locally. | Short-video creators avoiding subscriptions | 2026-12-17 |
| [Kdenlive](https://kdenlive.org/en/) | open-source | Windows, macOS, Linux | Do multicam/proxy editing and Whisper or VOSK subtitles in one editor. | Creators outgrowing simple editors | 2026-12-17 |
| [OpenShot](https://www.openshot.org/) | open-source | Windows, macOS, Linux | Make simple cuts and title cards without learning a pro editor. | Beginners making occasional videos | 2026-12-17 |
| [Subtitle Edit](https://github.com/SubtitleEdit/subtitleedit) | open-source | Windows, macOS, Linux | Fix subtitle timing, convert formats and transcribe with local Whisper engines. | Creators who ship SRT/VTT files | 2026-12-17 |
| [Buzz](https://github.com/chidiwilliams/buzz) | open-source | Windows, macOS, Linux | Transcribe audio/video offline to TXT, SRT or VTT with Whisper. | Creators who cannot upload footage to cloud tools | 2026-12-17 |
| [LosslessCut](https://github.com/mifi/lossless-cut) | open-source | Windows, macOS, Linux | Trim long recordings instantly without re-encoding quality loss. | Anyone cutting highlights from long footage | 2026-12-17 |
| [Whisper](https://github.com/openai/whisper) | open-source | Windows, macOS, Linux | Run speech recognition locally as a scriptable step in a caption pipeline. | Developers automating subtitle generation | 2026-12-17 |
| [SpokesX Multilingual Video Localization Calculator](https://www.spokesx.com/tools/multilingual-video-localization-calculator) | free | Web | Models 8-locale Latin and CJK script expansion, spoken duration trim targets, and 9:16 caption CPL safe-zone caps locally before rendering multi-market videos. | Indie creators and lean teams adapting short-form videos across international markets | 2026-12-18 |
| [SpokesX Video Thumbnail & Poster Contrast Checker](https://www.spokesx.com/tools/video-thumbnail-poster-contrast-checker) | free | Web | Audits WCAG 2.2 AA/AAA title contrast across 16:9, 9:16, 4:5, and 1:1 safe zones and generates zero-CLS HTML5 poster markup locally without uploading files. | Indie creators and web teams shipping accessible video thumbnails and HTML5 posters | 2026-12-18 |

### Write novels

| Tool | Pricing | Platforms | Solves | Best for | Verified |
|---|---|---|---|---|---|
| [novelWriter](https://novelwriter.io) | open-source | Windows, macOS, Linux | Draft a novel as plain-text scene files that work well with Git backups. | Novelists who want files they fully own | 2026-12-17 |
| [Manuskript](https://www.theologeek.ch/manuskript/) | open-source | Windows, Linux | Outline with index cards, character sheets and the snowflake method. | Planners switching from Scrivener-style tools | 2026-12-17 |
| [bibisco](https://bibisco.com) | freemium | Windows, macOS, Linux | Plan characters, scenes and storylines with guided interview questions. | Character-driven fiction writers | 2026-12-17 |
| [Zettlr](https://zettlr.com) | open-source | Windows, macOS, Linux | Write long Markdown manuscripts with citations and Pandoc export. | Research-heavy authors and academics | 2026-12-17 |
| [Pandoc](https://pandoc.org) | open-source | Windows, macOS, Linux | Convert manuscripts between Markdown, DOCX, EPUB, HTML and PDF in one command. | Authors publishing in multiple formats | 2026-12-17 |

### Publish & distribute

| Tool | Pricing | Platforms | Solves | Best for | Verified |
|---|---|---|---|---|---|
| [itch.io](https://itch.io) | revenue-share | Web | Publish a game page instantly, sell copies or take donations, set your own platform cut. | Indies who want zero gatekeeping | 2026-12-17 |
| [CrazyGames](https://developer.crazygames.com) | revenue-share | Web | Reach a large browser-game audience through test launch then full launch. | HTML5 devs chasing portal traffic | 2026-12-17 |
| [Poki](https://developers.poki.com) | revenue-share | Web | Get curated placement on a major web portal, usually with web exclusivity. | Polished games that can trade exclusivity for reach | 2026-12-17 |
| [Playgama](https://developer.playgama.com) | revenue-share | Web | Upload once with one SDK and syndicate to a partner portal network. | Devs who want many portals from one build | 2026-12-17 |
| [GameDistribution](https://gamedistribution.com) | revenue-share | Web | Syndicate an HTML5 game to publisher sites through their SDK. | Devs adding one more non-exclusive channel | 2026-12-17 |
| [Y8](https://developer.y8.com) | revenue-share | Web | List browser games on a long-running portal with ad revenue share. | Casual game developers diversifying portals | 2026-12-17 |

### Data & ledgers

| Tool | Pricing | Platforms | Solves | Best for | Verified |
|---|---|---|---|---|---|
| [Umami](https://github.com/umami-software/umami) | open-source | Web, Self-hosted | See traffic, referrers and events without cookies or consent banners. | Creators tracking their own sites and game pages | 2026-12-17 |
| [Plausible](https://github.com/plausible/analytics) | open-source | Web, Self-hosted | Get one-page privacy-friendly analytics instead of a heavy GA setup. | Solo creators who only need the headline numbers | 2026-12-17 |
| [Metabase](https://github.com/metabase/metabase) | open-source | Web, Self-hosted | Turn your own database of sales/plays into dashboards without writing SQL. | Indies keeping earnings data in a database | 2026-12-17 |
| [PostHog](https://github.com/PostHog/posthog) | freemium | Web, Self-hosted | Combine product analytics, funnels, replay and feature flags in one platform. | Tool/game makers measuring in-product behavior | 2026-12-17 |
| [Apache Superset](https://github.com/apache/superset) | open-source | Web, Self-hosted | Explore SQL data and build charts when spreadsheets stop scaling. | Data-heavy creators with a warehouse | 2026-12-17 |

### Agent skills

| Tool | Pricing | Platforms | Solves | Best for | Verified |
|---|---|---|---|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills) | open-source | Codex, Claude Code, Cursor | Teach a coding agent everyday engineering craft: TDD, review, specs. | Developers using coding agents daily | 2026-12-17 |
| [obra/superpowers](https://github.com/obra/superpowers) | open-source | Codex, Claude Code, Cursor | Force an agent through design, plan, test and review before shipping. | Devs tired of agents coding before thinking | 2026-12-17 |
| [anthropics/skills](https://github.com/anthropics/skills) | open-source | Claude Code, Codex | Get official document skills (docx/pdf/pptx/xlsx) and the skills spec itself. | Anyone authoring or using agent skills | 2026-12-17 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | open-source | Codex, Claude Code, Cursor | Add production-grade engineering workflows to a coding agent. | Web developers shipping with agents | 2026-12-17 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | open-source | Codex, Claude Code, Cursor | Apply React and web-design best practices through agent skills. | Frontend developers using agents | 2026-12-17 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | open-source | Codex, Claude Code, Cursor | Install a large all-in-one agent harness and skill toolbox at once. | Power users who want everything pre-wired | 2026-12-17 |
<!-- TOOLS:END -->

## Our projects

Transparency note: the maintainer's own projects are **not** mixed into the directory above. They live separately: convergent-save, caption-lint, story-state-check, creator-ledger and indie-creator-skills under the same GitHub account.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). One tool per PR, with evidence links.

## License

MIT for the directory data and tooling. Listed tools keep their own licenses and trademarks.
