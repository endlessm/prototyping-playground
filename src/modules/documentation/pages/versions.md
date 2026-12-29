---
title: Versions of a view
description: Keep every attempt at a screen, mark the one you're going with, and brief the next one.
order: 4.2
toc: true
---

## What are versions?

A view can keep its attempts as **versions**: v01, v02, v03 and so on. Nothing is overwritten, and no loose copies ("Home v2", "Home alt") pile up in the file tree. The tree lists the view once. Its page opens one version, with the **Versions** strip under it.

Each version has a status:

| Status         | Means                                                     |
| -------------- | --------------------------------------------------------- |
| In the running | Still a contender. Every new version starts here.         |
| Picked         | The one you're going with. A view has one pick at a time. |
| Rejected       | Dropped, but kept. It folds to a narrow tab in the strip. |

A version can also carry a **direction**: what the version after it should change. Directions keep the reason for each step beside the work.

Each version is a view with its own link, named states and comments. Comments stay on the version they were written on. Opening the view from the file tree opens the picked version, or the newest when nothing is picked.

Only views have versions. To show variations of one attempt (signed out, empty, failing), make separate views instead (see [named states](prototypes.md#what-are-named-states)).

## How do I start versions of a view?

Right-click the view in the file tree and choose **Make versioned**. The view becomes v01. Its link, comments and named states stay, and links to it keep working. Only the prototype's owner and Admins see this, while the studio runs on your computer.

## How do I read the Versions strip?

The strip shows the count, then the **Next** card, then every version, newest first. Each card is a small live picture of its version: click it to open that version. Its status shows as an icon; point at it to read it. An empty circle means in the running, a filled blue check means picked, and a struck circle means rejected. A note button means the version has a direction: choose it to read the direction.

- A rejected version folds to a narrow tab with its struck circle. **Unfold** it to see its picture, and **Fold** it again. The version you have open never folds.
- The filter buttons, one per status with its icon and count, show one status at a time. Press the same button again to show every version.
- On a card, the **Left** and **Right** arrow keys open the newer and older version. If the strip is hidden, show it first.
- **Hide versions** at the top of the page hides the strip, for presenting the screen. **Show versions** brings it back. This browser remembers your choice.

## How do I pick or reject a version?

Open the version, then use **Pick** or **Reject** on its card. The strip changes at once. Pressing the same button again puts the version back in the running. Picking another version puts the previous pick back in the running.

Rejecting never deletes anything. To delete a version, ask your agent: it removes the file and takes the version off the view's list, so the strip stays correct.

## When does my agent make a new version?

Only when you ask for one. Otherwise it changes the version you're working on. When a change looks big enough to keep the current version for comparison, it asks whether you want a new one first.

## How do I brief the next version?

Ask your agent, for example "make the next version of Card: round the corners". It writes your direction, copies the picked version (or the newest, when nothing is picked) to v05, and changes the new version to follow your direction. The version it came from keeps the direction, as "Direction from v02". It doesn't pick or reject anything unless you ask.

The **Next** card shows the version that comes next, the version it will be copied from ("From v02") and the direction waiting for it. Directions only read in the strip. To give feedback on a version, leave a comment on it.

## How do I compare two versions?

Choose **Compare** on the open version's card. The page splits in two: the open version on the left and another one on the right, both working. The right side starts with the picked version, or the next newer one that isn't rejected. Its card in the strip has a dashed outline. While comparing, click a card in the strip to put that version on the right. With a **Viewport size** on, both versions show at that size, at the same scale, and dragging the edge of either changes both. Choose **Compare** again, or **Stop comparing**, to go back.

To see every version side by side on one page, ask your agent for a review canvas of the view's versions.

## Who can change versions?

Only the prototype's owner and Admins, and only while the studio runs on your computer. Everyone else, and the published site, sees the strip, the statuses and the directions without Pick and Reject, and can still comment. See [Working as a team](team.md#who-can-change-what).

## Something went wrong with versions. What should I do?

- **"The status wasn’t saved"** comes with the reason. The strip goes back to how it was, and nothing changed. Check that the studio is still running and that the prototype is yours, then try again.
- **The versions show as separate views, without the strip**: the view's list of versions has a mistake, such as a deleted version still listed or two picks. Ask your agent to run the studio's checks and fix it; the message names the file.
