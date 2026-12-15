---
title: Skills and Recognition
description: How Endless Studios labels skills and recognises work. Covers the domain, subdomain and future-ready skill keys with the Skill Framework's descriptions, the older contribution types, how tasks award XP and levels, the XP each program awards, contribution badges, certificates, the six microcredentials and their criteria, domain microcredentials and the recognition the team is designing, each marked Today, Team model or Proposed.
toc: true
---

Sources: the app, `Endless-Game-Making-Studio/studio` `dev` at `eaa7d5f` (5 November 2026): its English locale, GraphQL schema, and profile and task components; this system's copy (`11517cbee`) has the same skill strings. The playground's `docs/brain` at `ffe336d` (9 September 2026): the curriculum's Assessment, the overview's Recognition systems, and Explore: Threadbare. The LX team's documents (internal): Skill Framework (working doc, last edited 6 May 2026), From Practice to Proof: Skill Progression and Recognition (7 July 2026), Endless Access <> ASU Digital Microcredentials (1 October 2026), Guidelines for Awarding Microcredentials (21 January 2026), Partners & Programs Checklist (24 November 2026; steps 18 to 21) and FY27 Learning Goals (14 May 2026; only what counts as a contribution and the XP milestones it tracks). Public pages read on 15 December 2026: the Explore: Threadbare playbook (https://endlessm.github.io/program-guides/explore-threadbare-playbook/), the Explore: Godot playbook (https://endlessm.github.io/program-guides/explore-godot-playbook/) and the Core: Threadbare playbook (https://endlessm.github.io/program-guides/core-threadbare-playbook/), each marked "Updated October 2026", the Partner Toolkit (https://endlessm.github.io/program-guides/partner-toolkit/) and ASU's public badge pages. The Skill Framework was read as a text export of its slides, which lists titles and descriptions out of order: each subdomain description and each Minimal, Moderate and Extensive descriptor was paired by what it says, and the subdomain pairings were checked against the matching Explore: Threadbare workshop. The export also lacks the spreadsheet the deck links for calculating skill value.

## Choosing labels

- Marks: **Today** is what the app does. **Team model** is how the LX team's documents say assessment and recognition work; the app may differ, and a view built on it is Proposed unless a Today part shows the thing. **Proposed** is a design the team is considering. **Outside the app** happens by hand or on another site. **Not enforced** is a rule the app doesn't apply.
- Use the app's keys below. Where Explore: Threadbare says "QA & Playtesting", "Project Workflow & Management" or "Go-To-Market", the app's strings win.
- Tasks, rewards, profile skills and the leader's XP form use the skill taxonomy. Pull-request contributions and Portfolio badges use contribution types.
- In samples, write the English names exactly as in the tables, such as "Go to Market". The API carries names, not keys, and the app drops any name it doesn't know.
- `SkillToken`, `TaskXpRewards` and the profile skill cards aren't in the copy at `11517cbee`. To bring them in, follow "Refreshing the copy" in `studios/README.md`. For their colours, see [App conventions](app-conventions.md). `Profile/UserBadges.vue` shows interests, not recognition.

## Domains and subdomains

Keys: `user_skills.domain.<key>` and `user_skills.subdomain.<key>`, in the Skills tab's order. "Covers" quotes the Skill Framework, with the first word of each example list lowercased; the last column names the Explore: Threadbare workshop that teaches the subdomain, which confirms each pairing.

| Domain | Subdomain | Covers | Explore: Threadbare workshop |
| --- | --- | --- | --- |
| Game Design `game_design` | Core Gameplay & Mechanics `core_gameplay_and_mechanics` | Build the fundamental systems that make the game fun to play. Examples: create player movement and abilities, design puzzle mechanics | 7: design a core loop for a character and storyboard it |
| | Game Feel & UX `game_feel_and_ux` | Make the game feel responsive and satisfying to interact with. Examples: add screen shake when hit, polish movement animations, build visual and audio player feedback systems | 8: signposting that guides a player without instruction |
| | Narrative & Storytelling `narrative_and_storytelling` | Create story content and dialogue that engages players. Examples: write character conversations, create story cut-scenes, design environmental storytelling elements | 6: write a found-document Artifact |
| | Progression & Motivation `progression_and_motivation` | Design systems that keep players coming back for more. Examples: create point scoring, build character leveling systems, offer achievement rewards | 9: design a skill tree |
| Art `art` | Animation & Effects `animation_and_effects` | Add movement and visual effects to game elements. Examples: animate characters, add particle effects | 2: an animated sprite sheet |
| | Aesthetics & Visual Design `aesthetics_and_visual_design` | Create and implement visual elements that define how the game looks and feels. Examples: design character sprites, create tilesets, choose color palettes | 1: an original pixel art asset |
| | Music & Sound `music_and_sound` | Tasks in this subdomain require learners to implement audio that enhances gameplay. Examples: add background music, create sound effects | 3: an original sound effect |
| Go to Market `go_to_market` | Marketing `marketing` | Promote games and connect with players to build awareness and interest. Examples: create social media campaigns, analyze target audiences, develop promotional materials | 10: a persona and a swag mockup |
| | Publishing & Distribution `publishing_and_distribution` | Get games to players through the right platforms and channels. Examples: submit games to app stores, manage release schedules, optimize for different platforms | 11: a promotional poster, after researching how players find games |
| Engineering `engineering` | Gameplay & Systems Programming `gameplay_and_systems_programming` | Implement game functionality through code and other game engine tools. Examples: creating scripts, configure node properties, create custom resources | 4: modify the player script's movement and abilities |
| | Optimization & Performance `optimization_and_performance` | Ensure games run efficiently and provide a smooth player experience. Examples: debug code errors, reduce lag and asset file size, improve loading times | 5: a performance report and a performance change |
| Management & Production `management_and_production` | Quality Assurance & Playtesting `quality_assurance_and_playtesting` | Test games to find problems and ensure they work as intended. Examples: find and report bugs, test game difficulty, organize playtesting sessions and gather player feedback | 13: three annotated bug or improvement reports |
| | Project & Workflow Management `project_and_workflow_management` | Organize tasks and coordinate team efforts to complete projects on time. Examples: create task lists, set deadlines, track project progress | 12: a moodboard and the task list that would deliver it |

## Future-ready skills

The keys are top-level. `future_ready_skills` is only the heading.

| Skill | Covers |
| --- | --- |
| Problem Solving `problem_solving` | Fixing what doesn't work by iterating and testing |
| Creativity & Design Thinking `creativity_and_design_thinking` | Generating and refining ideas and prototypes |
| Technical Literacy `technical_literacy` | Using the tools to build and polish |

The curriculum's ten broader learner-outcome skills aren't app labels.

The Skill Framework: "These essential skills apply across all subdomains. Each task is assigned minimal, moderate, or extensive levels." Its descriptors for each level, which the app's XP form labels Minimal (50 XP), Moderate (75 XP) and Extensive (150 XP) per skill (see Today under "Tasks, XP and levels"):

| Skill | Minimal (50 XP) | Moderate (75 XP) | Extensive (150 XP) |
| --- | --- | --- | --- |
| Problem Solving | limited scope, clear direction/guidance | multi-step, may require research/planning, iteration, and/or multiple solutions | open-ended, requires development of original work or novel solutions that may impact multiple game aspects |
| Creativity & Design Thinking | idea generation and selection occurs within constraints and/or a defined framework | may require iteration and independent design decision-making | requires initiation and oversight of unique artifact creation and refinement |
| Technical Literacy | requires foundational tool knowledge and application | may require programming and/or solid tool knowledge and application | requires programming and/or professional-level tool knowledge and application |

The XP values come from the app; the deck's text gives none and links a skill-value spreadsheet the export lacks. Its own example: the task "add touch controls" develops problem solving (figuring out implementation), creativity & design thinking (designing UI/UX) and technical literacy (using Godot).

## Contribution types

`contribution_type_<value>`: `engineering`, `game_design`, `art_and_sound` (Art & Sound), `management_production`, `go_to_market` and `future_ready` (Future-Ready). The form offers the first four. The last two appear only on existing records.

## Tasks, XP and levels

**Today:**

- Only program tasks carry XP; the app refuses XP on a game's task.
- In XP Assignments, a leader picks up to three subdomains. For each subdomain, they award each skill Minimal (50 XP), Moderate (75 XP) or Extensive (150 XP), labels with no locale keys. The task's XP is the total.
- The learner starts the task and submits it. A reviewer approves it or sends it back. For who reviews, see [Platform model](platform-model.md). For statuses, see [state enums](../skills/write-sample-data/references/state-enums.md).
- XP counts from submission (In Review). Approval keeps it, and sending the task back withdraws it.
- Leaders can also import XP from a GitHub repository's issues with Import skill achievements.
- XP shows on:
  - the task card, as "+ N XP" with a skill token per subdomain;
  - the task's Overview, as "Rewards (+ N XP)" with each skill's share;
  - leader analytics' XP Milestones, counting learners at 150+ and 500+ XP.
- Each subdomain gains a level per 1,000 XP, from Level 0; there's no overall level. The profile's Top Skills shows the three highest subdomains, and the Skills tab shows all thirteen. The team model agrees: "1000 XP = Level (in a subdomain)".

**Outside the app:** for Core: Threadbare, Program Ops imports each team's StoryQuest skill achievements by hand: they paste each team's repository address into Import skill achievements on the Threadbare game's admin page, with the main Threadbare game as the target. Importing a repository twice is safe, because it deduplicates; "Replace existing imports" stays unticked (Partners & Programs Checklist, step 20). The checklist calls this manual, with automation on the roadmap.

**Team model** (Skill Framework, From Practice to Proof, Core: Threadbare playbook):

- **Task:** "A defined activity that learners complete to practice and demonstrate specific capabilities. Each task awards XP, which is mapped to one or more subdomains and future-ready skills. Assessed by checklist, peer review, automated system, or mentor verification."
- **Skill Achievement:** "A verified capability earned once a learner accumulates a threshold amount of XP in a particular subdomain." The deck gives an example threshold, not a rule. The app has no separate skill achievement; its nearest is the subdomain level (an assumption, not a product decision).
- **Microcredential:** "Formal recognition that the learner has earned a set of skills, demonstrating applied learning and readiness in a broader area (such as a domain or role). It is portable, verifiable, and designed for recognition by educators, employers, and peers. It is earned by unlocking a defined combination of skills."
- **Assessment flow** ("skill-aligned task assessment"): a maintainer creates the task and labels it with its subdomains and future-ready skills (From Practice to Proof: "Maintainer tags skills and XP"); a learner claims it and works on it; a maintainer validates it as complete, "ideally after peer review"; the learner then collects the XP, added automatically. In Core: Threadbare, learners self-assign tasks and mentors or project maintainers verify them. "No subjective grading after the fact – just clear, criterion-based evidence."
- The difference from Today: the team model awards XP when a maintainer accepts the work; the app counts it from submission and withdraws it if the task is sent back.
- **What counts as a contribution** (FY27 Learning Goals): "submission to the asset library, ideas, playtests, peer feedback, StoryQuest submissions, PRs, and game production and marketing activities via the Threadbare repo."
- **Milestones the team tracks:** how many learners reach at least 150 XP and at least 500 XP (FY27 Learning Goals); during a program, Program Ops reports the XP thresholds learners have reached, counting only what is new that month (Partners & Programs Checklist, step 18). These are the two milestones leader analytics' XP Milestones counts. Never show the team's targets for them.

### XP the programs award

| Program or event | XP | Source |
| --- | --- | --- |
| Explore: Threadbare | 150 per workshop, 13 workshops | Explore: Threadbare playbook ("Each workshop earns 150 XP") |
| Explore: Godot | Sessions 2, 3 and 5: 150 each; Sessions 6 to 8 together: 200; Session 9: 325; Session 10: 525; Sessions 1 and 4 list none. Together 1,500 | Explore: Godot playbook ("Completing Explore: Godot brings them to 1500 XP") |
| Core: Threadbare | Milestones: Game Design Document (Sessions 1 to 7) 150, Project Board (Session 8) 150, Playtest Reflection (Sessions 9 to 13) 200, Pitch Deck (Sessions 14 to 17) 175, Final StoryQuest (Session 18) 675, together 1,350. One of three Required Art tasks brings it to 1,500. Add-Ons worth 150 or 225 each cover "the remaining 500 or so" to 2,000 | Core: Threadbare playbook ("How the 2,000 XP adds up") |
| More: Threadbare | At least 1,000 across the program's milestones, counted when the contribution is reviewed and merged | ASU Digital Microcredentials; Partner Toolkit |
| Lore Jam | At least 1,000 across the jam's tasks, counted when the team submits its LoreQuest | ASU Digital Microcredentials; Partner Toolkit |
| Explore: fAIrytales | At least 1,500, counted when the learner submits the final mini game; the Partner Toolkit marks the figure draft | ASU Digital Microcredentials; Partner Toolkit |

For the programs themselves, see [Programs](programs.md). For what a StoryQuest and a LoreQuest are, and who builds a LoreQuest, see [Threadbare](threadbare.md).

**Not enforced:** every award in the program playbooks is 150 XP or more (an Explore: Threadbare workshop, an Explore: Godot session, a Core Add-On), and program documentation calls 150 XP a task's floor. The app sets no floor, and its smallest award is 50 XP (one skill at Minimal).

## Badges

**Today:** badges recognise contributions, not tasks. Leaders record typed contributions on a game's GitHub pull request. Accepted ones show on the contributor's Portfolio under "Recognition Earned", one badge per type with a count, such as "x2".

**Proposed** (program documentation): badges for assets, ideas, playtests, peer feedback and StoryQuests.

**Proposed** (From Practice to Proof: "Upcoming designs include role progression on profiles, community badges, and new reward systems"). Nothing below is in the app.

- **Badge families**, "playful reminders that progress takes many forms":

  | Family                   | Examples                                                                                                                                                            |
  | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Community contribution   | Bug reports; playtest logs; documentation; a tutorial, guide or video "to help others learn how to build, design, or contribute to the game"; accessibility reports |
  | Experience participation | Participated in a Game Jam, a Challenge, an Explore, an Open Playtest                                                                                               |
  | Milestone reached        | 1st and 7th contribution to the game; 5 and 10 upvotes on a tutorial; participation in 1 and 2 playtests; 5 and 10 referrals                                        |

- The Skill Framework adds badges for non-skill achievements, such as XP reached across all subdomains, and a profile view of progress within each subdomain with an overall status for total XP.
- **Role progression on the profile:** as a learner's reputation grows, their profile role moves "from Newcomer to Top Contributor to Mentor-in-Training. Each role unlocks new tools, responsibilities, and ways to give back." The deck names two ways of contributing: a consistent contributor "does many small, low-complexity tasks" and accumulates XP steadily; a deep-impact contributor "tackles few but high-complexity tasks" and gains XP in large bursts. For the mentorship pathway, see [Learning model](learning-model.md).
- **Other rewards**, listed in the deck as ideas only: tokens, leaderboards, public spotlight, physical rewards, game character, place or quest naming rights, customizable avatars, and unlocks.

## Certificates and microcredentials

**Today:** a program or cohort admin issues a program certificate with "Issue Certificate" ("Generate Certificate" in the copy). It says the learner "has participated in the program". It shows in the profile's Certificates and on the program page (Open Certificate, Share Certificate). For whether Explore: Threadbare gives a certificate of completion, a conflict between sources, see [Programs](programs.md).

**Outside the app** (Partners & Programs Checklist, steps 19 and 21; Partner Toolkit): the team's process says the post-survey is the last item in each program, and completing it is what triggers a learner's certificate of completion, which the platform issues automatically. Before certificates go out, Program Ops confirms the list of qualifying learners with the partner, "the only human step". Learners under 13 can't have accounts, so they get no profile, XP or microcredential; they get a certificate only when the partner contacts the team to arrange it. For age rules, see [Platform model](platform-model.md). The app at `eaa7d5f` issues certificates by hand instead (see Source conflicts).

**Outside the app:** six microcredentials, issued in collaboration with the ASU Endless Games and Learning Lab, are earned through XP on the platform and claimed on ASU's site. Eligibility is set per cohort when the program is agreed, and Program Ops coordinates issuing with ASU only for cohorts marked microcredential-eligible, after confirming the eligible learners with the partner (Partners & Programs Checklist, step 21; Partner Toolkit). Learners need their own email address, which is how microcredentials are issued. They don't constitute academic credit; describe them as "offered in collaboration with ASU", with no wording that implies academic accreditation. The app has no microcredential screens or strings, so a view that shows one is Proposed. For who needs this proof, see "Proof that counts outside" in [User types](user-types.md).

Names, thresholds and criteria from Endless Access <> ASU Digital Microcredentials (1 October 2026); times from the Partner Toolkit:

| Microcredential | Program or event | Threshold | Time | ASU page |
| --- | --- | --- | --- | --- |
| Community Game Making | Core: Threadbare | At least 2000 XP across all five domains, counted when the learner submits the final StoryQuest | About 24 hours | [Community Game Making](https://credid.asu.edu/public/badges/5ae2d11f-fc97-4901-922c-d546d0e7f3e9) |
| Intro to Game Making with Godot | Explore: Godot | At least 1500 XP in Explore: Godot, counted when the learner completes the program and submits the final playable artifact | About 15 hours | [Intro to Game Making with Godot](https://credid.asu.edu/public/badges/81664001-f8fd-435b-9441-0718fae7e1e9) |
| Intro to Game Making with Godot - Facilitator | Explore: Godot, then its facilitator training | 1500 XP from Explore: Godot first, then the facilitator training layer | Not stated | [Facilitator](https://credid.asu.edu/public/badges/5f86eef1-b883-4638-8636-4ce05b838e0a) |
| Applied Game Making: Concept to Canon | A Lore Jam | At least 1000 XP through a Lore Jam, counted when the team submits its final LoreQuest | About 10 hours | None listed |
| Applied Game Making: Backlog to Contribution | More: Threadbare | At least 1000 XP through More: Threadbare, counted when the contribution is reviewed and merged by Threadbare maintainers | About 12 hours | Pending |
| Intro to Game Making with AI | Explore: fAIrytales | At least 1500 XP in Explore: fAIrytales, counted when the learner completes the program and submits the final mini game; the Partner Toolkit marks the credential and its threshold draft | About 15 hours | None listed |

- Write each name exactly as in the table. The Explore credential is "Intro to Game Making with Godot", never "Intro to Game Making" alone.
- Explore: Threadbare carries no microcredential of its own; its playbook says its XP counts toward Intro to Game Making with Godot (see Source conflicts).
- The Partner Toolkit adds that facilitators and mentors who hold a learner credential can earn a matching Mentor or Facilitator credential for Godot, AI and Community Game Making through an additional training layer, started by hand on request. Only the Godot facilitator credential has written criteria.

Earning criteria, in the ASU document's words:

- **Community Game Making**
  - Earn at least 2000 XP across the five domains of game making: Art, Game Design, Engineering, Go-to-Market, and Management & Production
  - Design, develop, and submit a playable StoryQuest using Godot and GitHub
  - Create and maintain a game design document (GDD) throughout the project lifecycle
  - Collaborate with peers using version control workflows, including branches and pull requests
  - Participate in team, peer, and mentor playtesting sessions and iterate on the game based on feedback
  - Produce and present a game pitch explaining narrative, mechanics, and unique design choices
  - Submit a final StoryQuest project that meets program acceptance criteria and is reviewed by program maintainers
- **Intro to Game Making with Godot**
  - Earned at least 1500 XP in Explore: Godot
  - Installed and navigated the Godot game engine
  - Played and critically analyzed existing games to identify design and mechanic choices
  - Modified or remixed an existing Godot project
  - Built and exported a first playable level or artifact inspired by the Threadbare world
  - Reflected on their game-making process and skills developed
- **Intro to Game Making with Godot - Facilitator**
  - Earned 1500 XP from Explore: Godot
  - Completed the Explore: Godot facilitator training
  - Demonstrated understanding of the Explore: Godot program structure, sessions, and learning goals
  - Prepared to deliver Explore: Godot sessions to learners and support learners through common creative and technical challenges in Godot
  - Prepared to fit their learners' context and needs
  - Reflected on their facilitation practice and learner outcomes
- **Applied Game Making: Concept to Canon**
  - Earned at least 1000 XP through a Lore Jam
  - Collaborated as part of a team throughout the jam
  - Designed and built an original LoreQuest set in the Threadbare world
  - Submitted a playable narrative experience that expands Threadbare canon
  - Participated in playtesting and iteration within the jam timeframe
  - Presented the team's LoreQuest
- **Applied Game Making: Backlog to Contribution**
  - Earned at least 1000 XP through More: Threadbare
  - Selected an issue from the Threadbare backlog aligned with their interests and skills
  - Broken down their issue into actionable steps and documented an implementation approach
  - Forked the Threadbare repository and built and tested a working prototype in Godot
  - Shared work in progress with peers and mentors and iterated based on structured feedback
  - Submitted a pull request following the Threadbare contribution guidelines and responded to maintainer review
  - Reflected on their creative process and shared their contribution with the community
- **Intro to Game Making with AI**
  - Earned at least 1500 XP in Explore: fAIrytales
  - Used AI tools to generate and refine game assets, dialogue, or mechanics
  - Evaluated and edited AI output through intentional creative decision-making
  - Designed and built an original mini game set in the Threadbare world
  - Demonstrated effective prompting and iteration with AI tools
  - Reflected on the role of AI as a creative collaborator in their process

**Team model** (Guidelines for Awarding Microcredentials, 21 January 2026):

- **Naming:** `[Activity or Domain] + [Level # (optional)]`, such as "Community Game Making", "Art 1" or "Micro Game Jam".
- **Size:** "Activities should involve 12-20 hours of participation or approximately 2000 XP to complete."
- **Evidence** for both XP and microcredentials: completed artifacts (a game prototype, design document or reflections), mentor or supervisor confirmation of active participation and contribution, and pull requests on GitHub issues with a designated XP value.
- Badges follow one shared design template. Its example badge carries the credential's name, the Endless Access wordmark, and the ASU and Endless Games and Learning Lab logos.

## Domain microcredentials

**Team model**, not issued in any source read: "Every 2000 XP across at least two subdomains within one domain earns a microcredential" (From Practice to Proof), named by domain and level, such as "Art 1" (Guidelines). The Guidelines also say XP "can accumulate toward domain-level credentials (approximately 2000 XP per level)". Label a view that shows one Proposed.

## Source conflicts

| Question | The sources say | Do |
| --- | --- | --- |
| How a certificate of completion is issued | The app at `eaa7d5f` (5 November 2026): a program or cohort admin issues it with "Issue Certificate". Partners & Programs Checklist (24 November 2026) and the Partner Toolkit: the platform issues it automatically when the learner completes the post-survey, after the partner list check | A Today view follows the app; a view of the post-survey trigger is Proposed until the app's code shows it |
| How many subdomains a domain microcredential needs | Skill Framework (6 May 2026): its example withholds the Art domain microcredential until the third Art subdomain reaches its threshold. From Practice to Proof (7 July 2026): 2000 XP across at least two subdomains of one domain | Follow From Practice to Proof |
| Whether Explore: Threadbare XP counts toward Intro to Game Making with Godot | Explore: Threadbare playbook (October 2026): yes. ASU Digital Microcredentials (1 October 2026): "at least 1500 XP in Explore: Godot", which its sessions award on their own | State the ASU criteria; mention the playbook's rule only when showing the playbook |
| Whether Intro to Game Making with AI is final | ASU Digital Microcredentials (1 October 2026): written in full, with no ASU page. Partner Toolkit (read 15 December 2026): "in draft", 1500 XP (draft) | Show it as draft |
| Which domains Community Game Making needs | ASU Digital Microcredentials (1 October 2026): all five. From Practice to Proof (7 July 2026): "~2000 XP average across multiple domains" | Follow the ASU document |
