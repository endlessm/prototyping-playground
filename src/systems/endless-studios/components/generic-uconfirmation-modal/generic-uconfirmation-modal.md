---
title: Confirmation modal
description: A modal that asks people to confirm an action, with a title, an optional explanation and Cancel beside the confirm button.
source: The app's own components/Generic/UConfirmationModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/UConfirmationModal.vue
---

## When to use

Use it before an action that's hard to take back: deleting a post or a comment, leaving a program, removing someone from a cohort. Don't use it for actions that can be undone; do them and offer an undo in a toast.

## How it behaves

- It has no close button in the corner, so people pick one of the two buttons.
- Cancel has focus when it opens, so Enter never confirms a destructive action by accident.
- Confirming emits `close` with `true`; Cancel, Escape and a click outside close it with nothing.
- Give the confirm button `confirm-color="error"` when the action destroys something.

## In Vue screens

The app opens it from code with `useOverlay()` and waits for the answer:

```vue
<script setup lang="ts">
import UConfirmationModal from '~/components/Generic/UConfirmationModal.vue'

const confirm = useOverlay().create(UConfirmationModal)

async function deletePost() {
  const confirmed = await confirm.open({
    title: 'Delete this post?',
    body: "You can't undo this.",
    confirmText: 'Delete Post',
    cancelText: 'Cancel',
    confirmColor: 'error',
  }).result
  if (confirmed) removePost()
}
</script>
```
