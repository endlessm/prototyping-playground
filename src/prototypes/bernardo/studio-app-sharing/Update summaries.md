---
studioId: pvgwyrw60va5c6hz
title: Update summaries
description: What every shared change carries in its pull request, so colleagues see it as a card under Get updates.
---

# Update summaries

Every Share opens a pull request (the person never sees it as one). The pull request carries one **update summary**, and that summary is the card colleagues see when they rest the pointer on **Get N updates** on the Prototypes page.

![The cards on hover](<./Hi-Fi/Gallery/5 Updates found.vue>)

This is the definition the platform's pull request skill will follow. No such skill exists yet: when the sharing feature is built, this becomes `src/platform/skills/share-work/SKILL.md`, and every agent that shares work writes the summary this way.

## One share, one card

- One Share is one pull request and one card. Several shares waiting show as several cards, one above another, newest first.
- A share covers one prototype, one component version or one studio change. Work on two prototypes is two shares.

## The block

The pull request body starts with this block. The app reads only what is inside it; the rest of the body is free for reviewers.

```md
<!-- studio:update -->
kind: New version
title: Home v03: code field first
summary: Tried the code field before the cohort list, so joining takes one step less.
where: Program discovery
<!-- /studio:update -->
```

| Field | On the card | Rules |
| --- | --- | --- |
| `kind` | The small label on top | One of: New prototype, Changes, New version, Component version, Studio update. |
| `title` | Bold line | What changed, as the colleague would name it. At most 60 characters. The prototype's or component's name for something new. |
| `summary` | The sentence under it | One or two sentences, at most 160 characters: what someone will see that is different, and why when it helps. |
| `where` | Part of the last line | The prototype or component it lands in. The card says "Your …" when it is the reader's own. |

The author and the time on the card's last line come from the pull request itself, never from the block.

## Writing the summary

- Start from the person's "What changed?" note in the Share dialog. Keep their words; tighten them only to fit.
- Without a note, write it from the change: what screens, states or versions are new or different.
- Plain language, in English. No file names, paths, branch, commit or pull request words, no IDs.
- Say what changed for the person looking, not how it was built ("Groups the sidebar links under Teach, Learn and Play", not "Refactored StudioSidebar.vue").
- A studio update says whether the app restarts to finish.

## Examples

| kind | title | summary |
| --- | --- | --- |
| New prototype | Badges Exploration | How learners see the badges they earned: an empty shelf and a full one. |
| Changes | Shorter join step | The join flow drops the confirmation screen; Join a cohort goes straight to the code. |
| New version | Home v03: code field first | Tried the code field before the cohort list, so joining takes one step less. |
| Component version | Studio sidebar v2 | Groups the sidebar links under Teach, Learn and Play. |
| Studio update | Check for updates | Adds this button. The app restarts to finish. |
