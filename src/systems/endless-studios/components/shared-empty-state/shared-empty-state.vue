<!--
  The empty state: the app's own components/shared/EmptyState.vue, copied unchanged. Rendered bare it shows only the
  illustration, so this file gives it the texts a program's empty community feed shows.
-->
<script setup lang="ts">
import EmptyState from '~/components/shared/EmptyState.vue';

withDefaults(
  defineProps<{
    /** The bold line under the illustration. */
    title?: string;
    /** The first line of explanation. */
    subtitle1?: string;
    /** A second line of explanation. */
    subtitle2?: string;
    /** Shows the orange button, which emits `actionButton`. */
    hasButton?: boolean;
    /** The button's text. */
    buttonText?: string;
  }>(),
  {
    title: 'Be the first one to post',
    subtitle1: 'Share a build, a question or a win with Game Making 101.',
    subtitle2: '',
    hasButton: true,
    buttonText: 'New post',
  },
);
</script>

<template>
  <EmptyState
    :title="title"
    :subtitle1="subtitle1"
    :subtitle2="subtitle2"
    :has-button="hasButton"
    :button-text="buttonText"
  />
</template>
