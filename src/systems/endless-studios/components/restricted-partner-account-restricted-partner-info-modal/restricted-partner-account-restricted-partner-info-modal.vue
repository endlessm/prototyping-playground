<!--
  The restricted partner info modal: the app's own components/RestrictedPartnerAccount/RestrictedPartnerInfoModal.vue,
  copied unchanged. The app opens it from code with `useOverlay()` when someone with a partner institution's account
  presses something their account can't reach, so it starts closed when rendered bare. This file passes `open`
  through to the modal underneath and keeps room for it, so the component page and the Lab show it open.
-->
<script setup lang="ts">
import { ref, watch } from 'vue';
import RestrictedPartnerInfoModal from '~/components/RestrictedPartnerAccount/RestrictedPartnerInfoModal.vue';

const props = withDefaults(
  defineProps<{
    /** Whether it shows. The app opens it with `useOverlay()`; OK closes it. */
    open?: boolean;
    /** The partner institution that set the account up, named in the description. */
    institution?: string;
  }>(),
  { open: true, institution: 'Maple Ridge School District' },
);

// OK closes it on the stage too; the dial opens it again.
const isOpen = ref(props.open);
watch(
  () => props.open,
  (open) => (isOpen.value = open),
);
</script>

<template>
  <!-- The modal covers its frame, so this keeps room for it on the Lab's stage, as the Modal examples do. -->
  <div class="h-[26rem] w-full">
    <RestrictedPartnerInfoModal v-model:open="isOpen" :institution="institution" @close="isOpen = false" />
  </div>
</template>
