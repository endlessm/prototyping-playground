---
title: Prompt modal
description: A small modal that asks for one line of text, with Cancel and Confirm.
source: The app's own components/Generic/UPromptModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/Generic/UPromptModal.vue
---

## When to use

The profile's linked accounts (`Profile/UserAccountsList.vue`) open it to change the Discord username. The app creates it with `useOverlay()` and awaits `open()`: the promise resolves with the text on Confirm, and with nothing on Cancel. For a yes or no question, use `Generic/UConfirmationModal`.

## In Vue screens

```vue
<script setup lang="ts">
const overlay = useOverlay()
const promptModal = overlay.create(defineAsyncComponent(() => import('~/components/Generic/UPromptModal.vue')))

const newName = await promptModal.open({
  title: t('change_your_discord_name'),
  label: t('your_discord_username'),
})
</script>
```
