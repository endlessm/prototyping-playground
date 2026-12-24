---
studioId: 73yd22zpqzp37y72
---
# Content status

What on the Home page is real, what is a sample and what is only proposed. The page itself carries no "Proposed" badges, so this list is the one place to check before quoting anything from it.

- **Real:** taken from a published or internal source, named in the Source column.
- **Sample:** stands in for real content that exists but wasn't available (a next event's date, a lesson's length).
- **Proposed:** something the platform doesn't have today, drawn to explore the idea.

Each section has its own heading below, in the page's order. Each ticket fills in only its own table. Claims follow the spec's "What may be claimed" table.

## Licenses to honor before anything is published

| Item | License | What it asks |
|---|---|---|
| Threadbare's art: every sprite, tile and house on the page (Hero, Next build, Workshop tools, Live events, Closing CTA, Footer; copied from github.com/endlessm/threadbare directly or through Onboarding Flows) | CC BY-SA 4.0, The Threadbare Authors | Attribution: name The Threadbare Authors, link the license (creativecommons.org/licenses/by-sa/4.0/) and say what was changed (sprites trimmed, sheets aligned, the elder's halves rejoined, the Footer's pieces redrawn in greens). ShareAlike: anything adapted from them (the green silhouettes, the composed scenes) is shared under CC BY-SA 4.0 too. The page carries no credit line yet: add one (the Footer is the natural place) before a public launch |
| StoryQuest covers (Community work, Hero Play) | Not stated | The showcase gives no license for its previews: confirm rights and full credits with the makers (`_guest/art/SOURCES.txt`) |
| Tiny Glade on Ep. 18's cover | Its makers' | Confirm before a public launch (Live events) |
| Partner logos | Their owners' | Whoever owns each relationship confirms (Partners) |

## Top bar and shared kit

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Endless Studios logo | Real | The app's own navbar logo (`logo-endless-navbar.svg` in the Endless Studios system) |
| Learn, Teach, Play, Contribute | Real | Bernardo's brief; Contribute replaces Make |
| Log in, Create free account | Real | The app's signed-out top bar has both (as Log in and Sign up). In this prototype they go nowhere yet; the wording is the spec's |
| Domain colors (Game Design cyan, Art purple, Go to Market green, Engineering orange, Management & Production rose) | Real | The app's profile domain badges (`getDomainColor`) |
| "Join 20,000+ other learners" (kept in `_kit/tokens.ts`, `claims`) | Real | 2025 Impact Report: 20,000+ learners in 11 countries |
| The origami piece for Animation & Effects shows a five-pointed star (Learning path, Next build, Closing CTA v03) | Real (flag) | v05's flat origami set, Bernardo's own pick, shown unchanged. Listed because the page avoids star polygons in its own geometry; Bernardo decides whether it stays |

### Second look (`_kit2`)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| "The Workshop" as the name in the top bar, beside the Endless mark | Real name, Proposed lockup | Bernardo's comment on the Footer; the Site builder now shows this bar |
| Page colours (tangerine, cobalt, berry, leaf, plum, lagoon, butter) | Proposed | Taken from the origami set |


## Hero

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Learn, Teach, Play, Contribute switch and the eyebrow "Welcome to the Workshop" | Real | Bernardo's brief; switch and eyebrow from Center Aligned v05 |
| Hero titles and lines for the four choices (v01, v02, v03) | Proposed | Written for this page; Teach and Play keep v05's titles. Shared in `Home/_hero/choices.ts` |
| "Free in Endless Access programs", "Free for educators in Endless Access programs" | Real | Spec, What may be claimed (price). Round 2: the hero no longer shows these two; the who-line below says it |
| Who-line under every hero's actions: "Your account is free. Learners use it to join an Endless Access program with their educator’s code; educators use it to run one." | Proposed (round 2) | Written from the FAQ's published sources (`_faq/answers.ts`): "The game, the Workshop and every program are free for learners and educators", "Create a free account, then join with the code your educator gives you", "Create a free educator account and run any program in the Workshop"; the system's platform model ("The Workshop … is where programs, portfolios and the community live"). For Bernardo to review |
| Learn line: "Seven of them make a mini-game of your own inside Threadbare, our game." | Proposed (round 2) | Replaces "a quest of your own": programs are the quests (spec, Next build). Joana's course ends in a mini-game, not a program |
| Learn meta: "Ages 13+" | Real | Spec, What may be claimed (ages) |
| Teach line: "Start with the Educator Training, free and at your own pace. Then a playbook for every program, session by session." | Proposed (round 2) | Own pace: the system's Programs (Educator Training, "at each facilitator's own pace"). Free: the FAQ's sources (every Endless Access program free for educators; the training is the first step of that free path, and the paid offer is "instructor training and live support"). Confirm "free" with the team before launch |
| Teach meta: "Educator Training: 4 parts and a certificate" | Real | The system's Programs (4 sections; a certificate for each facilitator who completes it) |
| Play line: "Learners built the StoryQuests, short story games inside Threadbare." | Proposed (round 2) | The gloss is written here; StoryQuests are real (Threadbare showcase) |
| v03: "I want to · pick one", and on a phone the map above the words, with no road between the stops | Proposed (round 2) | UX review, item 7 |
| Ages 13+ (Explore), 15+ (Core and More) | Real | Spec, What may be claimed (ages) |
| Learn: the course "Make your first game", its seven lessons, what each makes, tools and steps | Proposed | Joana's Onboarding Flows (`_parts/lessons.ts`), from her Phase II memo. The app has no such course today. Round 2: her "Play a quest, then pull it apart" / "what a quest is made of" and the course line's "a quest of your own" became "mini-game", since quests are the programs on this page |
| Learn: lesson lengths (5, 8, 6, 7, 6, 10, 4 min) | Sample | Joana's samples |
| Learn: the sidebar (Workshop, Play, Learn, Make, Contribute) | Proposed | Joana's signed-in sidebar in Onboarding Flows |
| Learn: lesson art (Threadbare sprites, the Explore: Threadbare banner, the Pixel Stitch picture) | Real | Threadbare art copied from Onboarding Flows `_parts/art/` |
| Teach: Educator Training and its four parts (Overview, Structure and tools, Walk the Walk, Wrap-up), "Free, at your own pace" | Real (round 2: "Free" Proposed, see the Teach line) | The system's Programs, as in v05 (`WaveTeach`) |
| Teach: playbooks and sizes: Explore: Threadbare 13 workshops, Explore: Godot 10 sessions, Core: Threadbare 18 sessions, More: Threadbare 6 milestones | Real | Spec, Hero; the system's Programs |
| Teach: each playbook's first page: its sessions, workshops or milestones and what learners make in each, plus one line about the program (`_hero/content.ts`, `playbookPages`) | Real | The system's Programs (`context/programs.md`, from the published playbooks of October 2026), titles kept, "learners make" shortened. The lines about each program are written here from the same source |
| Teach: "4 parts · Free, at your own pace · A certificate when you finish" | Real (round 2: "Free" Proposed) | The system's Programs, Educator Training (4 sections, own pace, a certificate for each facilitator who completes it) |
| Teach: the playbook drawn as a browser page with a shelf of four books | Proposed | Drawn here. The playbooks are public web pages (program-guides), not this layout |
| Play: Threadbare and Endstar, how each runs (browser; install on PC or Mac) | Real | v05's `games.ts`; play.threadbare.game |
| Play: StoryQuests El Hilo Que No Tejí, Renya: Beyond Sorrow, El Abrigo, Eldrune, with credits | Real | Threadbare showcase previews and credits (`_guest/art/SOURCES.txt`, `Intent hero/_below/sections.ts`) |
| Play: "Play Threadbare" opens play.threadbare.game | Real | Link used in Joana's resources |
| Contribute: the scene (Threadbare sprites, fence, grass) | Real | Threadbare art copied from Onboarding Flows; the composition is drawn here |
| Contribute: bounty "Three ambient loops for the village", $50, 18+ | Sample | Joana's paid bounty "Ambient dungeon soundscape — 3 loops", $50 (`_parts/data.ts`), renamed for the village |
| Contribute: "Under 18: your name in the credits" | Proposed | Joana's recognition bounties (`TB_BOUNTIES`), marked Proposed there |
| Contribute: monthly challenge "Build a house for the village", ends Jan 15, "The best houses move into Threadbare" | Sample | Joana's challenge (`_parts/gallery.ts`) |
| Contribute: "Rosmery needs a character for Night Market", "Rosmery’s game began at the Lore Jam" | Sample | Joana's open project Night Market by Rosmery, "Lore Jam winner, now growing into a full quest", which needs Aesthetics & Visual Design (`_parts/content.ts`) |
| Contribute: "See open bounties" and the bounty's "See the bounty" open contributions.endlessstudios.com | Real | The contributions site Joana's Earn section links to |
| Contribute: "Join the challenge" and "Offer to help" | Proposed | No real page exists for a monthly challenge or for offering help, so both go nowhere yet (spec: only links to things that exist open a page) |
| "Paid bounties are for 18+ · Everyone gets their name in the credits" | Proposed | Paid 18+ is real (spec); a name in the credits for everyone comes from Joana's proposed recognition bounties |
| "Threadbare, our game" and "Threadbare and Endstar are our games" in the hero's lines | Real | Both are Endless Access games (spec, Play; the system's Programs) |
| v02: the three requests as one sentence each ("Threadbare’s village needs three ambient loops.", "This month, everyone builds a house for the village.", "Rosmery needs a character for her game, Night Market.") | Sample | The same three samples as above, said as sentences (spec, Hero v02) |
| v03: the board's sign "Open calls" and the four places' names (A lesson, The playbooks, The games, The board) | Proposed | Written for One world; "Open calls" is true for the bounty, the challenge and Rosmery's own game |
| v03: the map of four stops as the hero's "I want to" chooser, at every width | Proposed | Replaces the pill switch in One world only |
| v03: the board's villagers (elder, musician, player) | Real | Threadbare art already in `_hero/art/`, copied from Onboarding Flows by ticket 03 |

### Hero, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| The four headlines and lines (`_hero/r2-copy.ts`) | Proposed | Written for these versions |
| The 12 drawing steps ("Draw the outline" … "Put it in a level"), shown as a Pixel Stitch lesson "Draw your hero" | Sample | Drawn here; the lesson is from Joana's course |
| The orange creature and its four paints | Proposed | Drawn here, no Threadbare art |
| Teach: "Before the first session: the Educator Training. 4 parts, free, at your own pace." | Proposed | "Free" still to confirm with the team, as above |
| Contribute: "Paid, for 18+. Under 18: your name in the credits.", "The best houses move into Threadbare.", "Make a game with someone." | Sample (wording Proposed) | The same three samples as above |
| "Ages 13+" and the line under the actions | Removed | Bernardo's comments |


## Next build

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Your next build starts here" and the five cell names (Responsible use of AI, Learning Pathways, XP & Community, Tools, Quests & sidequests) | Real | Bernardo's brief (spec, Next build) |
| Lede "Skills, tools and people to take you from a first idea to a game others play." and each cell's one line | Proposed | Written for this page (`Home/_next-build/content.ts`) |
| AI: "Work made with AI is marked AI-assisted" | Real | Spec, Next build (one of the two true things); Threadbare's contribution rules ask an AI-made asset to cite its tool and who used it (system context, Threadbare) |
| AI: "Lessons ask what an answer means, not only for the fix" | Real | Spec, Next build (the second true thing); the Learning First AI principle (system context, Learning model) |
| AI: the "Launch poster" piece with an AI-assisted mark, and the "Before you fix it · What does this line do?" step with a line of Godot code | Sample | Drawn here to show the two true things as interface. The app has no such mark or step screen today |
| Learning Pathways: the route of workshops (Story, Pixel art, Animation, Code; v02 adds Sound and Posters), each one hour, "4 h of workshops · 3 domains" | Real | Explore: Threadbare's one-hour workshops (system context, Programs); domains from `_kit/tokens.ts` |
| Learning Pathways: picking your own route across domains | Proposed | The app has no custom path today (spec, Learning path) |
| XP: +150 XP per Explore: Threadbare workshop, in its skill | Real | Explore: Threadbare playbook, "Each workshop earns 150 XP" (system context, Skills and recognition) |
| XP: a level per 1,000 XP in one skill, the reward chip (domain over skill, "+N XP") | Real | The app today (system context, Skills and recognition: Tasks, XP and levels) |
| XP: the learner's progress, "350 / 1,000 XP to level 2" (1,350 XP in the skill), and the bar at 35% | Sample | A made-up learner; the bar measures the current level only |
| Community: "Recognition earned" with contribution badges and counts (Art & Sound ×2, Game Design ×1) | Real (counts Sample) | The app's Portfolio shows one badge per contribution type with a count (system context, Skills and recognition: Badges) |
| Tools: Pixel Stitch, Melody Loom, Godot in the browser, "Nothing to install" | Real | Tools of the Explore: Threadbare workshops; Pixel Stitch and Melody Loom run on the Make page, Godot's web editor in the browser (Joana's Onboarding Flows `content.ts`) |
| Tools: the drawn Pixel Stitch window (tool rail, colors) with the Threadbare musician sprite | Sample | Drawn here as interface; the sprite is Threadbare art copied from Onboarding Flows (via `Home/_hero/art/`) |
| Quests & sidequests: programs as quests, short lessons as sidequests | Proposed | Spec, Next build. The app has no quest or sidequest names today |
| Quests: Explore: Threadbare (13 one-hour workshops, 13+), Explore: Godot (10 sessions, 13+), Core: Threadbare (18 sessions, 15+) | Real | System context, Programs; spec, What may be claimed (ages) |
| Quests: progress 3 of 13 workshops, two sidequests done | Sample | A made-up learner |
| Round 2: sidequests set apart from the program under "Sidequests, any time"; the quests cell's line "Programs are your quests. Short lessons are sidequests, on their own, any time."; v01's key "A short lesson, any time"; v02's "Sidequest, any time" | Proposed (round 2) | UX review, item 1: the lessons are Joana's sample course, not parts of Explore: Threadbare |
| Round 2: on the builder's page, "Make your path below" (Learning Pathways) and "See every tool below" (Tools) go down to Learning path and Workshop tools when they are shown | Proposed (round 2) | UX review, item 4 |
| Sidequests: Draw your hero (8 min), Make a theme song (6 min), Write what they say (7 min) | Proposed (lengths Sample) | Joana's lessons (`_parts/lessons.ts`), as in Learning path |
| Clay pieces (shield, stepping stones and flag, trophy, palette, storybook) and origami skills | Real | Existing art copied into `Home/_next-build/art/` from `Intent hero/_intent/clay/` and `origami-flat/`; which piece stands for which cell is chosen here |

### Next build, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Shorter line for each of the five subjects (`_next-build/r2-content.ts`) | Proposed | Only claims already listed above |
| Example path Story, Pixel art, Sound, Code: "4 one-hour workshops" | Real (the choice of four Proposed) | Explore: Threadbare's one-hour workshops |
| "+150 XP" in Aesthetics & Visual Design, for a piece "recognised by the program leader" | Real (the piece Sample) | Marked as a sample on the page |
| The line of Godot code and "AI suggested this line. It makes the hero fall a little faster every frame." | Sample | Written here |
| Draw your hero, 8 minutes | Proposed (length Sample) | Joana's lessons |
| "Open Pixel Stitch" | Real | Opens the tool |

### Next build, from the Paper file (v07)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Four cells instead of five: Learning Pathways, XP & Skills, Tools, Community. Responsible use of AI and Quests & sidequests are not in this version | Proposed | Bernardo's drawing (Paper, Scratchpad, v03); copy in `_next-build/r3-content.ts` |
| Learning Pathways: the thirteen skills on rings around a learner | Real (the placing Sample) | The app's thirteen subdomains and their domain colours (system context, Skills and recognition; `_kit/tokens.ts`); which ring a skill sits on means nothing |
| Learning Pathways: three routes of three or four skills each | Sample | Examples of a route; picking your own route is still Proposed, as above |
| The learner's and the contributor's photos | Sample | Sample faces this prototype already uses (`_home/faces/`) |
| Cell name "XP & Skills" | Proposed | Bernardo's rename of "XP & Community" in the Paper file |
| XP: "+150XP" in Visual Design, in green | Real (the green Proposed) | 150 XP per Explore: Threadbare workshop, as above; Bernardo's note that an XP gain reads in green |
| XP: "Level 1" and "350 XP" with the bar at 35% | Sample | A made-up learner; the bar measures the current level only |
| Tools: Pixel Stitch, Melody Loom, Godot, PatchWorkShop, Whispering Well as a moving row | Real | The Workshop tools section's own tools and pictures (`_workshop-tools/tools.ts`) |
| Cell name "Community" and its line "Help build the games. Every piece is credited." | Proposed | Written for this version; the claim is the FAQ's "every piece is credited" |
| Community: Lucía M.'s post (the text, "Contributed to Threadbare · 2 h", 24 likes, 6 replies, "In the credits") | Sample | A made-up contribution. The app has no feed of posts today; the sprite is the Threadbare musician already on this page |


## Learning path

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Make your own learning path" and its subtitle | Real | Bernardo's brief (spec, Learning path) |
| The 13 skills, their domains, what each workshop makes and its tool | Real | Explore: Threadbare's 13 one-hour workshops (the system's Programs; Learn offers in `Intent hero/_intent/offers.ts`) |
| A workshop counts as 1 hour | Real | Programs: "13 standalone one-hour workshops" |
| Domain colors | Real | `_kit/tokens.ts` `domains` (the app's domain badges), not the program page set in `offers.ts` |
| Skill art (13 origami pieces) | Real | The origami set picked in Subdomain Illustrations, copied from `Intent hero/_intent/origami-flat/` into `_learning-path/art/` |
| Programs: Explore: Godot (10 one-hour sessions, 13+), Core: Threadbare (18 one-hour sessions plus about 6 hours on your own, 15+), More: Threadbare (6 milestones, about 12 hours, 15+, after Core or knowing Godot), and what each makes | Real | The system's Programs catalog, from the published playbooks |
| Program art (code chip, game box, steps and flag) | Real | Existing clay pieces, copied from `Intent hero/_intent/clay/`; chosen for programs here |
| Lessons (v02): titles and what each makes (Play a mini-game, then pull it apart; Write what they say; Make a jump feel good; Draw your hero; Make your hero walk; Make a theme song; Share it and play a friend's; A 15-second trailer; Your first script in Godot; Coins, a counter and a sound; Ask AI why your code breaks) | Proposed | Joana's Onboarding Flows (`_parts/lessons.ts`): her course "Make your first game" and lesson library. The app has no such lessons today. Her "Play a quest, then pull it apart" became "Play a mini-game…" here, since quests are the programs on this page (brief 15-fixes) |
| What three workshops and Core make, in plain words: "A sketch of signs that lead the player to a house in Threadbare", "A short piece of writing that fits Threadbare's story", "A skill tree for Threadbare", "A playable adventure inside Threadbare, built as a team" | Proposed | Rewritten from the sources' own deliverables (Frays End, Artifact, StoryWeaver, StoryQuest) so no unexplained name shows (brief 15-fixes). The Programs context: a StoryQuest is "their own adventure inside Threadbare" |
| Lesson lengths (5, 7, 8, 8, 9, 6, 4, 9, 12, 11, 7 min) | Sample | Joana's samples |
| Which domain each lesson sits in | Proposed | Mapped here from Joana's lesson skills: Design and Story to Game Design, Art and Music to Art, Code to Engineering, Sharing to Go to Market. Management & Production has no lesson |
| Your path: a custom course with its total time and what you'd make | Proposed | The app has no custom course today (spec, Learning path) |
| How time adds up: the plain sum of each piece's length in minutes; programs count their hours of sessions, not the work on your own; nothing in weeks | Proposed | Decided here (`_learning-path/path.ts`, `totalMinutes`). No source gives a program's length in weeks |
| "Create an account to keep your path" | Proposed | Spec: the action is to create an account to keep it. Account actions go nowhere yet |

### Learning path v03 and v04 (ticket 07)

Same pieces, lengths and time rule as above. Only what these two versions add:

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| v03 Route map: one upright line per domain and a gray line for whole programs, side by side on a wide map (programs under Management & Production, in the last column) and one under the other on a narrow one, and the order of stops along each line | Proposed | Drawn here. Programs sit on their own line: the map doesn't say which domains a program covers |
| v03 Your line's small arrows and its "Start" and "Finish" tags | Proposed | Drawn here (brief 15-fixes) |
| v03 The starting line (Core Gameplay & Mechanics, Draw your hero, Gameplay & Systems Programming, 2 h 8 min) | Sample | Chosen here so the map shows a line before anyone taps it |
| v03 "Your line": it joins the picked stops in the map's order, not the order they were tapped (lines left to right on a wide map, top to bottom on a narrow one; on a wide map each line is run down or up, whichever keeps the line from turning back), and the numbers, the ticket and what's read out follow it | Proposed | Decided here, following the coordinator's rule (brief 07-fixes-2) |
| v04 Two ways: Specialize deals three pieces of one domain (workshops first, then lessons); Branch out deals one piece from each of three domains | Proposed | Spec, Learning path v04; the hand size (three) and the dealing order are chosen here |
| v04 The order of the ten mixes of three domains that Deal again turns through, starting with Game Design, Art and Engineering | Proposed | Chosen here |
| v04 "Only 2 pieces here so far … Management & Production has 2 workshops and no short lessons yet, so there's nothing to swap in": its hand has two cards, Swap off, and a way to Branch out | Real | Management & Production has two workshops and no lesson in these pieces; accepted as is by the coordinator, no piece invented |
| v04 Course names "Your Art course", "Game Design, Art and Engineering" | Proposed | Written here |

### Learning path, second look (v05 to v07)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Skills, domains, what each workshop makes and the art | Real | The same `_learning-path/pieces.ts`; no new words |
| Your path, hours, picking and lessons | Removed | Bernardo's comments: the section only shows the cards |


## Workshop tools

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Streamline across Workshop Tools" | Real | Bernardo's brief (spec, Workshop tools) |
| Ledes ("Draw it, score it, build it, share it…", "Follow one hero…", "Pick a tool and watch it work…") and "Most of them run in the browser, with nothing to install" | Proposed (claim Real) | Written for this page. 8 of the 11 run in a browser: the seven Tailor tools ("no account, platform login or install") and the Godot Web Editor (system context, Programs: Maker tools; Devices) |
| The tools: Pixel Stitch, Melody Loom, PatchWorkShop, Whispering Well, Signposting, SkillWeaver, NameForge, Godot, Backstitch, Endstar | Real | System context, Programs (Maker tools; Other Endless Access tools); spec, Workshop tools. Block Coding left out: "no longer part of our programs" |
| What each Tailor tool, Godot and Backstitch makes, and its exports (PNG, sprite sheet or GIF; WAV; game-ready PNG; PDF or picture) | Real | System context, Programs: Maker tools table; Godot from the programs' tables and the Partner Toolkit ("the engine Threadbare is built in"); Backstitch from the Our tools page as quoted there. Worded shorter here (`Home/_workshop-tools/tools.ts`) |
| Endstar: "Games built as worlds, with friends, in real time", "Installed on Windows or macOS" | Real | endlessstudios.com/endstar ("Build games by building worlds", "Invite a friend to build together in real-time", Windows and macOS through the Endless Launcher), read 2026-12-22; Programs: installed through a launcher |
| Baby Godot, "A gentle first step into Godot", Coming soon, no link | Proposed | Spec (Bernardo's answer 3); Programs, Proposed: the playground's Make page calls it a kid-friendly on-ramp to Godot, in beta, with no working link |
| Grouping into Make the pieces, Build the game, Work together (v01, v03), and which tool sits in which group | Proposed | Group names from the spec; the sorting was decided here. Endstar sits with Backstitch for building together with friends |
| Tool colors (Art, Game Design, Engineering for the workshop that uses each tool; Management & Production for Backstitch, Go to Market for Endstar) and the small labels (Pixel art, Sound, Houses…) | Proposed | Chosen here; the domain colors are the kit's |
| Pictures of the tools at work (Pixel Stitch with its Frayed Frog example, Melody Loom with a short melody, PatchWorkShop's Rainbow House, Whispering Well's Threadbare story, Signposting's map, SkillWeaver's example tree, NameForge's name, the Godot web editor, backstitch.dev) | Real | Taken from each tool's own page on 2026-12-22 (`.scratch/marketing-home/notes/proof/08/capture-tools.mjs`, then `capture-hd.mjs`); the melody and the example chosen were picked here |
| v01's crops: one part of each tool, some set on the tool's own background color (Melody Loom's waveform, NameForge's name card, Godot's logo, SkillWeaver's lower branch, Backstitch's two editors), each with its own square crop for the phone (Godot's is its head mark); Pixel Stitch's square sets the frog on its own canvas checks, tiled | Real (arrangement chosen here) | Cut from the captures above by `proof/08/crops.py`; nothing drawn over them. Melody Loom's waveform (its second channel, recolored onto a pale teal ground without the grid) and Endstar's crop of the app's own `endstar-bg.webp` come from `proof/coordinator/cut.py` |
| v03's Pixel Stitch window: the frog's canvas and the palette's four rows set side by side, closer than on the page | Real (arrangement chosen here) | Both cut from one capture of Pixel Stitch; on the page the palette sits further right, beside other panels |
| The house in v02's scene | Real | Exported from PatchWorkShop itself (Rainbow House, its own PNG) |
| v02's story: one hero drawn, given a sound, placed in a scene, brought into Godot, shared with Backstitch | Proposed | Spec, Workshop tools v02. The hero is Threadbare's musician sprite (copied via `Home/_hero/art/`, originally Onboarding Flows) |
| v02 and v03's drawn Godot editor (scene tree Level, Hero, House; the hero selected, with handles at the box's corners) and Backstitch view (Synced, your yellow cursor on the hero, a teammate's pink cursor on the house, a history of Hero and House in those colors) | Sample | Drawn here as interface; not screenshots of Godot or Backstitch |
| Group art: clay palette, code chip and game stall | Real | Existing clay pieces copied from `Intent hero/_intent/clay/`; which piece stands for which group was chosen here |
| "See all tools" opens access.endlessstudios.com/tools | Real | The Endless Access Our tools page |

### Workshop tools, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| The frog | Real (redrawn here) | Pixel Stitch's own sample drawing, read cell by cell; the blue friend is the same drawing recoloured |
| The pond, the sound wave, the teammate's cursor and the Godot handles | Proposed | Drawn here as illustration, not screenshots |
| The frog's line for each tool, both ledes, "You drew the green frog. Your teammate added the blue one in the same Godot project." | Proposed | Built on what `tools.ts` says each tool makes |
| "Hear the croak" | Proposed | A sound made in the browser, not a Melody Loom export |
| v06: the tools' screens | Real | Cropped from the captures listed above |


## Student quotes

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Join 20,000+ other learners" (the number from `_kit/tokens.ts` `claims`) | Real | Bernardo's title; 20,000+ from the 2025 Impact Report (spec, What may be claimed) |
| Lede "Our programs reached learners in 11 countries in 2025." | Real (wording Proposed) | 2025 Impact Report: 20,000+ learners reached across all learning experiences, 11 countries |
| The three quotes, names and universities (Deborah, New York University; Faris, American University of Dubai; Bassam, Abu Dhabi University) | Real | endlessstudios.com home, Testimonials, compared character by character by `proof/09/interact.mjs` on 2026-12-22 (`Home/_student-quotes/content.ts`) |
| The three portraits | Real | The same page's files (133 × 133 px), saved in `.scratch/marketing-home/assets/portraits/` and copied into `Home/_student-quotes/art/`; drawn at 64 px at most so they stay sharp on a 2x screen |
| Each student's color (orange, blue, rose) and the quotation marks | Proposed | Chosen here from the kit's hero choice colors; the color carries no meaning |
| v03: 108% growth in Godot skills, Jordan, about 1,375 learners | Real | endlessaccess.org/partners ("growth in Godot skills among about 1,375 learners in Jordan"), read 2026-12-22 |
| v03: 92% of learners said earning the Certificate of Completion motivated them, UTP, Peru, 82 learners surveyed | Real | endlessaccess.org/partners ("of UTP learners in Peru said earning the Certificate of Completion motivated them (82 learners surveyed)"), read 2026-12-22 |
| v03: 20,000+ learners reached in 2025, 11 countries, 2025 Impact Report | Real | Spec, What may be claimed |
| v03: the small drawings (11 squares for 11 countries; two bars labeled Before and After, the second 2.08 times the first; 100 squares with 92 filled) | Proposed | Drawn here from the figures. "Before" and "After" read the published "growth" as a change from start to end of the program; the source doesn't name the two moments |
| "577 learners in one year (UTP, 2025)" | Not used | Allowed by the spec but not found on the public pages read on 2026-12-22, so v03 shows three figures, one per quote |

### Student quotes, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| v05: "Each dot is 20 learners." | Proposed | Arithmetic on the published 20,000+: 1,000 dots |
| v06: "1 of 3" | Proposed | A counter |

### Student quotes, learners globe (v07)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| v07: the nine places marked on the globe (United States, Mexico, El Salvador, Peru, Nigeria, South Africa, Kenya, Jordan, United Arab Emirates) | Sample | Places the system's context documents name (Personas, User types) and the three students' universities. Not the 2025 Impact Report's list of 11 countries, which wasn't found in the repository: replace with that list before publishing (`Home/_student-quotes/r3-places.ts`) |
| v07: each card's town ("New York, United States", "Dubai, United Arab Emirates", "Abu Dhabi, United Arab Emirates") | Proposed | Read from each student's published university; the site doesn't name a town |
| v07: Alexandra's quote ("I didn't think I could be a designer because I didn't know how to draw, but this course showed me I could learn."), "UTP learner and Threadbare intern", Lima | Real | access.endlessstudios.com/blog/2025-endless-access-games-and-learning-programs-impact-report, read 2026-12-23, word for word. No portrait is published with it, so the card shows her initial (`Home/_student-quotes/r3-places.ts`) |
| v07: other published learner quotes, not used | Not used | Read 2026-12-23 on access.endlessstudios.com. With a place: Dulce (After The Tremor team, Universidad Tecnológica del Perú, on /games/threadbare) and Diego (UTP, in the UTP partnership post), both Peru again; Felix (University of Vermont, in "Talent is everywhere"), the United States again. With no place named: Thamirys (/learning/explore-godot), Bayan Alawneh and Ysamar (the More: Threadbare post) |
| v07: the land's shape | Real | Natural Earth 1:50m land (public domain) through `world-atlas`, reduced to a 720 × 360 map in `Home/_student-quotes/art/land.png` |
| v07: no count of learners per place | By decision | Bernardo's notes on the Paper file, 2026-12-23 |


## Partners

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| The 23 partner logos | Real | Published on endlessstudios.com (home) and endlessaccess.org/partners, saved 2026-12-21. Shown in one color: trimmed and turned into masks from the saved files |
| Partner names (screen readers and hover) | Real | The two sites' own alt text for each logo |
| Title "Trusted by universities, schools and studios" | Real | Bernardo's section title |
| Grouping into universities, schools and nonprofits, games industry (v03) | Proposed | Grouped here. Games for Change and Global Game Jam sit under games industry, ÁNIMA Formación Dual and SMASH under schools and nonprofits |
| Partner counts per group (v03: 10, 8, 5) | Real | Counted from the 23 saved logos, not a published figure |
| "Become a partner" link | Real | Opens endlessaccess.org/partners in a new tab |

Before a public launch, whoever owns these relationships confirms the logos (spec, Out of Scope).

### Partners, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| v06: "See all 23 partners", "Show fewer partners" | Proposed | Labels; 23 is the count of saved logos |
| v05: Universities, Schools and nonprofits, Games industry | Proposed | The grouping listed above |
| Logos of NYU, WPI, E-Line Media and Champlain College | Real (flag) | Soft at this size: sharper files are needed |


## Community work

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Selected work from the community" | Real | Bernardo's brief (spec, Community work) |
| Lede "Threadbare, and the short games learners built inside it." | Proposed | Written for this page from the StoryQuest description in `Intent hero/_intent/games.ts` ("a learner's own mini-game story, played inside Threadbare") |
| The seven StoryQuests: El Hilo Que No Tejí, Renya: Beyond Sorrow, El Abrigo, After The Tremor, Nora and the Impossible Homework, Sueños nocturnos, Eldrune; and Threadbare | Real | Threadbare showcase previews and titles as this prototype already uses them (`Intent hero/_below/sections.ts` `railGames`, `_guest/art/SOURCES.txt`) |
| Credits: "@Nox871 and team, Universidad Tecnológica del Perú" (El Hilo Que No Tejí); "Learners at Universidad Tecnológica del Perú" (Renya, After The Tremor, Sueños nocturnos, Eldrune); "Explore and Core learners" (El Abrigo, Nora); "Endless Access and learner teams" (Threadbare) | Real | As written in `Intent hero/_below/sections.ts` and `Intent hero/_intent/games.ts` ("Learners at …" is that file's wording) |
| One line per game ("Lino searches a world of broken memories for his dog, Manchitas." …) | Real | `Intent hero/_intent/games.ts`; Sueños nocturnos' line from `_community05/lead/proof.ts`. Not checked again against the showcase |
| "StoryQuest · Plays inside Threadbare", "Our game · Plays in your browser" | Real | `Intent hero/_intent/games.ts` ("Inside Threadbare", "In your browser") |
| "Play Threadbare" opens play.threadbare.game | Real | The link the hero already uses (`Home/_hero/content.ts`, `urls.threadbare`) |
| Covers | Real | The showcase's own WebP previews, copied into `Home/_community-work/art/` from `_guest/art/`, `_community05/lead/art/` and `_home/art/game-loom.webp`. The showcase gives no separate license for these previews: confirm rights and full credits before a public launch (`_guest/art/SOURCES.txt`) |
| Renya's cover shows a five-pointed star on her staff and small plus-shaped sparkles on her hat | Real (flag) | The learners' own art, shown unchanged. Listed because the page avoids star polygons and crosses in its own geometry; Bernardo decides whether it stays |
| v03: each box's color | Proposed | Chosen here per game from the page's soft tints, ink passing AA |

### Community work, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Lede "Seven games made by learners, alongside Threadbare." (v04, v05) | Proposed | Counted from `games.ts` |
| "This story plays inside Threadbare, free in your browser. No account needed." and "Our own game, free in your browser. No account needed." (v04, v05) | Real (wording Proposed) | `games.ts`; the FAQ's answer about accounts |
| "A Threadbare story", "The game itself" (v06) | Proposed | Labels |
| Main characters cut out of their covers (v05, v06) | Real (crop made here) | The same covers; the rights to confirm are the same |
| Paper colour behind each work (v06) | Proposed | Chosen here |


## Live events

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Learn from the best in the industry with live events" | Real | Bernardo's brief (spec, Live events) |
| Subtitle "Show and tells, behind the scenes, technical walkthroughs and live demos, streamed every month at the Loom Lounge." | Proposed (wording) | The spec says "subtitle as in the brief" but the brief's exact words aren't in the run's notes; written here from the four formats the spec names. "Every month": the Endless Access blog's "Livestreams · New every month" (read 2026-12-22) |
| The four formats: show and tells, behind the scenes, technical walkthroughs, live demos | Real | Spec, Live events |
| The formats' one-line descriptions ("Makers show their work and talk it through", "How Threadbare gets made, mess included", "A tool or a system, one step at a time", "Built on screen while you watch") and their colors | Proposed | Written here; colors are the kit's domain colors |
| Loom Lounge, "A monthly live stream from the team that makes Threadbare" | Real | "Announcing The Loom Lounge" on access.endlessstudios.com/blog (a live stream series about building Threadbare in the open); the blog's "New every month" |
| "Bring your questions. Join the process. Build with us." (v01) | Real | The same announcement's closing lines |
| Ep. 19 "What Oddworld Taught Us About Building Game Worlds", Nov 13, 2026, 47 min, its link | Real | The Educators page of access.endlessstudios.com ("Webinars, livestreams and stories") links it to youtube.com/watch?v=1ztMXmpbEhM; date and length from that video's YouTube listing, read 2026-12-22 |
| Ep. 18 "Tiny Glade and Why Cozy Games Spark Creativity", Nov 13, 2026, 53 min, its link | Real | Same Educators page, linking youtube.com/watch?v=HpsmF1WqyIQ; date and length (53:22) from that video's YouTube listing, read 2026-12-22. Both episodes carry Nov 13, 2026 on YouTube (Ep. 18 was recorded live at the Meaningful Play conference); confirm the air dates with the Loom Lounge team before a public launch |
| Ep. 19's cover | Real | The episode's own YouTube thumbnail, unchanged |
| Ep. 18's cover: Tiny Glade on screen, a tower among blossom trees | Real (crop chosen here) | Cut from a frame of the episode that YouTube publishes (`i.ytimg.com/vi/HpsmF1WqyIQ/maxres2.jpg`), without the hosts, their names or the game's menu. Tiny Glade's art belongs to its makers: confirm before a public launch |
| "Watch on YouTube", "All past streams", "Every past stream", "See it on YouTube" open youtube.com/@EndlessAccess/streams | Real | The channel's streams page, linked from the same Educators page. The next episode's link says "See it on YouTube", not "Watch live", while its date is a sample weeks away |
| Next episode: "When to stop tweaking and show the world your game" | Sample | Joana's sample event in Onboarding Flows (`_parts/data.ts`, `EVENTS`). No public page names the next episode |
| Next episode's date, Friday, January 15, 2027 | Sample | Looked up again on 2026-12-22 (Educators page, blog, YouTube, web search): no date published. Chosen here as a Friday in January (past episodes aired on Fridays). No time of day is shown: none is published, and none is invented |
| Next episode's format, Show and tell | Sample | Chosen here |
| The villagers' scene for the next episode (houses, bush, flowers, musician, elder, sheep) | Real art, Proposed scene | Threadbare art (CC BY-SA 4.0, The Threadbare Authors), copied from `Home/_hero/art/` (musician, elder) and `Home/_closing-cta/art/` (the rest) into `Home/_live-events/art/`; composed here |
| v02 grouping into "Coming up" and "Past episodes"; v03's poster and its line-up of the four formats | Proposed | Layouts drawn here |

### Live events, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Next episode: title, Friday, January 15, 2027, show and tell | Sample | The same sample as above. The page doesn't label it as one |
| "A show and tell, live on YouTube from the team that makes Threadbare.", "Free to watch. No account needed.", "Free show and tell" | Proposed | Written here |
| "Next live event", "Coming up", "Past episodes", "All episodes on YouTube", "Watch on YouTube" | Proposed | Labels. For the next event the button opens the channel's streams page |
| Stills of episodes 19 and 18 | Real (crops made here) | The covers listed above; episode 19's is slightly brightened |


## FAQ

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| The eight questions (Is it free? … Is it in Spanish?) | Real | Spec, FAQ (Bernardo's list); each one is also asked on the public pages below |
| Title "Questions? We got you" | Real (wording borrowed) | The heading of the FAQ on access.endlessstudios.com/learners ("Questions? We got you") |
| Lede "The quick answers people ask us most." | Proposed (wording adapted) | From the same page: "The quick answers learners ask us most." |
| Answers in general: each one at most two sentences, worded here from the sources below (`Home/_faq/answers.ts`, with every source quoted) | Real (wording Proposed) | Every quote was found on its page on 2026-12-22 by `.scratch/marketing-home/notes/proof/12/sources.mjs` |
| Is it free? Free: "Threadbare, the Workshop and every Endless Access program, for learners and educators." Paid: "Live coaching from our team, a program we set up and run with you, and programs from other organizations." | Real (round 2: "Live coaching from our team" Proposed, renamed so it can't be confused with the free Educator Training) | access.endlessstudios.com/workshop ("Endless Access programs are free. Programs run by other organizations can be paid."); access.endlessstudios.com/games/threadbare ("The game, the Workshop and every program are free for learners and educators."); endlessstudios.com/educators/programs/threadbare ("If you want instructor training and live support, or a program we set up and run with you, we quote that separately."); spec, What may be claimed (price) |
| Do I need to know how to code? "No, and neither does your educator. You start by playing Threadbare, and the programs take you from your first mod (a change to a game that already exists) to a game of your own." | Real (round 2: the gloss and the drawn step "Change a game" Proposed) | access.endlessstudios.com/educators ("No game dev experience needed, for you or for them."); /games/threadbare ("No. You start by playing, and the programs take you from your first mod onwards."); /workshop ("from your first mod to a game of your own") |
| How old do I have to be? "Anyone can play Threadbare, and programs start at 13: Explore is 13+, Core and More are 15+, and Encore, internships by selection, is 18+. Bounties, paid tasks on Threadbare, are only for adults, 18 and over." | Real (round 2: the glosses Proposed; Encore's from "Internships with select partners", "18+ · by selection") | /games/threadbare ("Anyone. Our programs are for learners 13+, and Core and More are for 15+."); /educators (Encore "18+ · by selection"); Joana's Safety page in Onboarding Flows ("Paid bounties are only for adults, 18 and over"); spec, What may be claimed (ages) |
| Do I need to install anything? "Threadbare and Explore: Threadbare run in a web browser, with nothing to install. Explore: Godot, Core and More use Godot, a free game engine you install once on a laptop." | Real | access.endlessstudios.com/learners ("A laptop or Chromebook with a browser. Explore: Godot, Core and More use Godot, a free game engine you install once."); /workshop (Devices) |
| Can I play without an account? "Yes, Threadbare plays in your browser with no account. Joining a program takes a free account and the code your educator gives you." | Real | /learners ("Threadbare is free to play in your browser, no account needed."); /workshop ("Create a free account, then join with the code your educator gives you.") |
| Can I bring it to my class? "Yes, every Endless Access program is free for educators too. Create an account, take the facilitator training (about two hours), and our team helps you set up." | Real | /educators (create your free account; facilitator training, "about two hours in all"; "Contact our team. We'll set up your program"); /games/threadbare ("Create a free educator account and run any program in the Workshop.") |
| Who can see my work? "In a program, your educator and your group: learner work stays private to that group. Work you contribute to Threadbare is public, and every piece is credited." | Real | /workshop ("Learner work in a program is kept private to that group."); endlessstudios.com/educators ("You do, and so do the students in the cohort you set up."); /games/threadbare ("your work on it is public", "Every one is credited.") |
| Is it in Spanish? "Yes. The Workshop, Threadbare and the program materials all work in English and Spanish." | Real | /workshop ("The whole site works in English and Spanish."); /games/threadbare ("English and Spanish, for both the game and the programs."); endlessstudios.com/educators/programs/threadbare ("Materials come in English and Spanish") |
| "Ask us something else" opens access.endlessstudios.com/contact-us | Real | The contact page the Workshop page links as "Talk to us" |
| v02: which group each question sits in (Learn: code, age; Teach: class; Play: install, account; Contribute: who can see my work; Everyone asks: free, Spanish), the panel titles "For learners", "For educators", "For players", "For contributors", "Everyone asks" and "I'm here to" | Proposed | Sorted and written here |
| v02: the tab follows the hero's choice; choosing a tab changes only the FAQ | Proposed | Decided here, so choosing a tab never moves the hero above |
| v02: a panel with one question (Teach, Contribute) also shows that answer's small drawing (the same as v03's) | Proposed (facts Real) | Drawn here, so the four panels are equally full at one height |
| v02: each panel's link: More for learners (access.endlessstudios.com/learners), More for educators (access.endlessstudios.com/educators), Play Threadbare (play.threadbare.game), How work gets into Threadbare (access.endlessstudios.com/games/threadbare) | Real (labels Proposed) | The published pages the answers come from; each answered 200 on 2026-12-22 |
| v02: clay rocket (Learn), storybook (Teach), controller (Play), blocks (Contribute) | Real (art) / Proposed (pairing) | Existing clay pieces copied from `Intent hero/_intent/clay/` into `Home/_faq/art/`; which piece stands for which group was chosen here |
| v03: the small drawings (Free and Paid; Play, Mod, Make your own; 13+, 15+, 18+ on a line; In the browser and Install Godot once; No account and Free account; Free account, Training about 2 h, Your first session; Your educator and group and Everyone; English and Español) | Proposed (facts Real) | Drawn here from the answers above |
| Icon tile colors (v01) and card colors (v03) by the hero choice each question belongs to | Proposed | Chosen here from the kit's hero choice colors |

### FAQ, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| The answers in `_faq/r2-answers.ts`: free first, "Other providers may charge", ages as three lines, install by device | Real (wording Proposed) | The sources quoted in `answers.ts` |
| "Getting started", "Programs and your work", "¿Está en español?" | Proposed | Written here |
| "Play Threadbare" and "See how to run a program" inside the answers | Real (labels Proposed) | play.threadbare.game and access.endlessstudios.com/educators |


## Closing CTA

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Title "Join a community and build stories", actions Start Today (main) and Talk to Us | Real | Bernardo's brief (spec, Closing CTA) |
| Start Today goes nowhere | Real | An account action (spec: account actions go nowhere yet) |
| Talk to Us opens endlessstudios.com/about/contact in a new tab | Real | Endless Studios' contact page ("General questions, press, partnerships or support"), read 2026-12-22 |
| "Free for learners and educators in Endless Access programs" (v01, v03) and "Free in Endless Access programs" (v02) | Real | Spec, What may be claimed (price) |
| Ledes: "There's a plot in the village with your name on it" (v01), "Learners, educators and players, making games together" (v02), "Thirteen skills, from pixel art to playtesting, come together in the story you make" (v03) | Proposed | Written for this page |
| v01: the village's pieces (patchwork and wool houses, quilted trees, bushes, carrots, radish, tomatoes, barley, two bobblebleats, a spindlehop, flowers, the stitched grass and dirt tiles) | Real | Threadbare's own art, copied from the game's repository (github.com/endlessm/threadbare, CC BY-SA 4.0, The Threadbare Authors) into `Home/_closing-cta/art/` |
| v01: the elder, the musician and the storyvore | Real | Threadbare art via `Home/_hero/art/` (originally Onboarding Flows; the elder's halves rejoined there) |
| v01: the village as one scene, the empty plot and "This plot is yours" | Proposed | Composed here; Threadbare has no such village or plot for a visitor |
| v01: the light on the plot, the musician walking over to it and the elder facing it | Proposed | Composed here |
| v01: the see-through house standing on the plot once as the village comes into view (and again while Start Today is pointed at or focused), and the meadow ending in its stitched edge turned over | Proposed | Composed here (ticket 15) |
| v02: the lines and their colors | Proposed | Drawn here; colors are the kit's domain and hero choice colors |
| v03: the 13 skills and their origami art | Real | Explore: Threadbare's 13 one-hour workshops; The origami set picked in Subdomain Illustrations, copied from `Intent hero/_intent/origami-flat/` |
| v03: the book, its cover "Your story" and "13 skills, one story" | Proposed | Drawn and written here |

### Closing CTA, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| "Free for learners and educators in Endless Access programs." | Real | As above; no other new words |
| v04: the sheet that folds into six origami skills; v06: the 13 skills together | Real art, Proposed scene | The page's origami set |
| v05: the pop-up card | Proposed | Drawn here in code; a stand-in for an illustration |


## Footer

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Terms of use (about.endlessstudios.com/terms), Privacy policy (about.endlessstudios.com/privacy), Code of conduct (the Endless Access Community's CODE_OF_CONDUCT.md on GitHub), Help center (the Notion help center) | Real | Joana's Onboarding Flows `_parts/Footer.vue`; each opened on 2026-12-22 (`.scratch/marketing-home/notes/proof/14/links.json`). The help center's address now redirects to "Endless Studios Platform Help Center" |
| Safety and privacy opens endlessstudios.com/safety | Real | The public site's own footer link ("Privacy & Safety"). The page itself says "Coming soon" and points to Parents and families, the Privacy policy and Contact. Joana's link went to a view of her prototype, not a real page |
| Contact us opens endlessstudios.com/about/contact | Real | The contact page Closing CTA's Talk to Us uses. Joana's footer used `mailto:help@endlessstudios.com`, which can't be opened to check; the Privacy policy names support@endlessstudios.com |
| v02's links: Programs for learners, Workshop tools, Live streams; For educators, Program catalog, Partner with us; Play Threadbare, Endstar, Community; Open bounties, Threadbare on GitHub, Discord | Real (link names Proposed) | access.endlessstudios.com/learners and /tools, youtube.com/@EndlessAccess/streams, endlessstudios.com/educators, /educators/programs, /partners, /endstar and /community, play.threadbare.game, contributions.endlessstudios.com (asks to sign in), github.com/endlessm/threadbare, discord.com/invite/joinendless (Endless Access). All opened on 2026-12-22. Which page sits under which choice, and the short names, were chosen here |
| v01 and v03's Learn, Teach, Play, Contribute | Proposed (round 2) | They now do what the top bar's four words do: set the hero's choice and go up to it (UX review, item 9). Before round 2 each opened its column's first page |
| The art credit in all three versions: "Art from Threadbare by The Threadbare Authors, under CC BY-SA 4.0.", "Threadbare" linking to github.com/endlessm/threadbare | Proposed (round 2), for Bernardo to review | The license and its holder from the repository (see Licenses above). The license asks for a link to the license itself too; the line links it (creativecommons.org/licenses/by-sa/4.0/) |
| English / Español | Proposed | Drawn only: choosing Español marks it as chosen and the page stays in English (spec, Out of Scope: Spanish copy) |
| The ASU note: "Microcredentials developed with the ASU Endless Games and Learning Lab. Our collaboration with Arizona State University is not a formal academic program and does not confer academic credit." | Real | Both sentences word for word from access.endlessstudios.com (its footer carries the second), read 2026-12-22; spec, What may be claimed (ASU) |
| © 2026 Endless Studios | Real | The year is the current one; endlessstudios.com's footer reads "© 2026 Endless Studios" |
| The logo (v01, v03) | Real | The system's `logo-endless-studios-orange.svg` (white word mark), as in Joana's footer |
| v02's very large "Endless Studios" | Proposed | Set in the system's heading font, not the brand logo; one hero choice color per column, letter by letter |
| v01's warm dark (stone, not midnight), two rows, the shield on Safety and privacy | Proposed | Joana's proposed footer in Onboarding Flows (`_parts/Footer.vue`) |
| v03's horizon: houses, quilted trees, bushes, crops, the elder, the musician, the storyvore, a bobblebleat and a spindlehop | Real art, Proposed scene | Threadbare's art (github.com/endlessm/threadbare, CC BY-SA 4.0, The Threadbare Authors), copied from `Home/_closing-cta/art/` into `Home/_footer/art/` and redrawn in four greens each; composed here |
| Links with no real page | None | Every address the footer uses answered with its page on 2026-12-22 |

### Footer, second look (v04 to v06)

| Item | Real / Sample / Proposed | Source |
|---|---|---|
| Links, addresses, the ASU note and the art credit | Real | `_footer/links.ts`, unchanged |
| The very large "The Workshop" | Real name, Proposed drawing | Bernardo's comment; lettered here |
| "Support", "Policies", "by Endless Studios" | Proposed | Labels |
| English · Español | Proposed | Plain text with English current: there is no Spanish copy |
| Safety and privacy | Real (flag) | The page still says "Coming soon" |
