---
title: Restricted partner info modal
description: Tells someone whose account a partner institution set up that the feature they pressed isn't part of their program, and that a personal account unlocks it.
source: The app's own components/RestrictedPartnerAccount/RestrictedPartnerInfoModal.vue, copied unchanged from Endless-Game-Making-Studio/studio 4a5087452.
app: components/RestrictedPartnerAccount/RestrictedPartnerInfoModal.vue
---

## When to use

The app's RestrictedButton opens it when a learner with a partner institution's account presses a feature their account can't reach. Use it, through RestrictedButton, wherever a feature is closed to those accounts. It explains; it doesn't offer a way out, so don't use it for limits a person can lift themselves.

## How it behaves

It has no header and no close button: a title, the institution's name in the description, a line about personal accounts, and one OK button that emits `close`. It sits on the gating gradient, centred.

## In Vue screens

The app opens it from code with `useOverlay()` and passes the person's first institution:

```vue
<script setup lang="ts">
import RestrictedPartnerInfoModal from '~/components/RestrictedPartnerAccount/RestrictedPartnerInfoModal.vue'

const { $auth } = useNuxtApp()
const restrictedPartnerModal = useOverlay().create(RestrictedPartnerInfoModal)

function explainRestriction() {
  restrictedPartnerModal.open({ institution: $auth.user?.institutions?.[0]?.name })
}
</script>
```
