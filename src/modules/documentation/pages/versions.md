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

The strip shows the count, then the **Next** card, then every version, newest first. Each card is a small live picture of its version: click it to open that version. Its status shows as an icon; point at it to read it. A filled check means picked. A note button means the version has a direction: choose it to read the direction.

- **Unfold** a rejected version's tab to see its picture, and **Fold** it again. The version you have open never folds.
- The filter buttons, one per status with its count, show one status at a time. Press the same button again to show every version.
- **Newer version** and **Older version** at the top of the page step through the versions. On a card, the **Left** and **Right** arrow keys do the same.
- **Hide versions** at the top of the page hides the strip, for presenting the screen. **Show versions** brings it back. This browser remembers your choice.

## How do I pick or reject a version?

Open the version, then use **Pick** or **Reject** on its card. Pressing the same button again puts the version back in the running. Picking another version puts the previous pick back in the running.

Rejecting never deletes anything. To delete a version, ask your agent: it removes the file and takes the version off the view's list, so the strip stays correct.

## How do I brief the next version?

Write a direction on the **Next** card: choose **Write the direction for v05** (**Edit direction for v05** once one is written), say what should change, and **Save**. Then either:

- Choose **New version** on the Next card. The studio copies the picked version (or the newest, when nothing is picked) to v05 and opens it. Your direction moves onto the version it was copied from, as "Direction from v02", and the Next card is empty again.
- Or ask your agent to "make the next version of Card". It reads the Next direction, makes the version the same way, and changes the new version to follow your direction. It doesn't pick or reject anything unless you ask.

To change the direction a version already has, open it and choose **Edit direction from v04** on its card. Saving it empty removes it.

## How do I compare two versions?

Choose **Compare** on the open version's card. The page splits in two: the open version on the left and another one on the right, both working. The right side starts with the picked version, or the next newer one that isn't rejected. Its card in the strip has a dashed outline. While comparing, click a card in the strip to put that version on the right. Choose **Compare** again, or **Stop comparing**, to go back.

To see every version side by side on one page, ask your agent for a review canvas of the view's versions.

## Who can change versions?

Only the prototype's owner and Admins, and only while the studio runs on your computer. Everyone else, and the published site, sees the strip, the statuses and the directions without the buttons, and can still comment. See [Working as a team](team.md#who-can-change-what).

## Something went wrong with versions. What should I do?

- **"The status wasn’t saved"**, **"The direction wasn’t saved"** or **"The version wasn’t created"** come with the reason. Nothing changed. Check that the studio is still running and that the prototype is yours, then try again.
- **The versions show as separate views, without the strip**: the view's list of versions has a mistake, such as a deleted version still listed or two picks. Ask your agent to run the studio's checks and fix it; the message names the file.
