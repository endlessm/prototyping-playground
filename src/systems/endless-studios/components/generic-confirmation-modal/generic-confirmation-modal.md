---
title: Confirmation modal (legacy)
description: The app's older yes-or-no modal — one question in the middle, an orange confirm button and an optional Cancel — built on the ModalTemplate shell.
source: The app's own components/Generic/ConfirmationModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452. Built on the app's ModalTemplate.
app: components/Generic/ConfirmationModal.vue
---

## When to use

Existing leader and feed screens ask with it before deleting something: a post in the community feed (`CommunityFeed/index.vue`), a task, an FAQ, a resource or an upload in a program's or game's leader tabs (`Leader/Program/Tabs/*`), and leaving an enrollment code unsaved (`EnrollmentCode/Leader/CreateEditEnrollmentCodeRightSlide.vue`).

For a new confirmation, use the Confirmation modal built on `UModal` (`Generic/UConfirmationModal.vue`) through `useOverlay` instead: it waits for the answer and puts focus on Cancel.

## How it behaves

- Both buttons, the close button and a click on the backdrop call `closeModals`, a helper the app's global mixin gives every component. Confirm then emits `confirm`; the others emit `cancel`.
- Always pass `body` and `confirmation-btn-text`: their defaults call `this.$t` outside a component and fail.
- Leave `cancelation-btn-text` empty to show only the confirm button.

## In Vue screens

Import the copied file and show it while its id is the open modal:

```vue
<script>
import ConfirmationModal from '~/components/Generic/ConfirmationModal.vue'

export default {
  components: { ConfirmationModal },
  methods: {
    askToDeletePost(post) {
      this.postToDelete = post
      this.openModal('delete-post')
    },
  },
}
</script>

<template>
  <ConfirmationModal
    v-if="isThisModalOpen('delete-post')"
    id="delete-post"
    :body="$t('are_you_sure_you_want_to_delete_this_post')"
    :confirmation-btn-text="$t('yes')"
    :cancelation-btn-text="$t('cancel')"
    @confirm="deletePost"
  />
</template>
```
