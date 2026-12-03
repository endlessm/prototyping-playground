<!--
  A comment under a feed post: the app's own components/CommunityFeed/Comment.vue, copied unchanged.
  Screens don't use this file: they import `~/components/CommunityFeed/Comment.vue` and pass it a `comment` object.
  This file spreads that object into props of their own, so the component page and the Lab's Playground can fill it.
-->
<script setup lang="ts">
import { computed, getCurrentInstance, provide, watchEffect } from 'vue';
import Comment from '~/components/CommunityFeed/Comment.vue';
import { createAuth } from '../../runtime/auth';
import { NUXT_APP_KEY, useNuxtApp } from '../../runtime/nuxt-app';

const props = withDefaults(
  defineProps<{
    /** The commenter's username, shown beside the picture and used for the profile link. */
    username?: string;
    /** The comment's text. @mentions link to profiles. */
    text?: string;
    /** How many hours ago the comment was written. */
    hoursAgo?: number;
    /** The commenter's picture address. Without one the picture shows its placeholder. */
    imageUrl?: string;
    /** Who is signed in. Admins see the delete button on hover. A view chooses this with `system.user`. */
    viewer?: 'learner' | 'mentor' | 'admin';
  }>(),
  {
    username: 'priya',
    text: 'Pick one palette of about 16 colors and treat it as a rule. Lospec has good ones to start from.',
    hoursAgo: 2,
    imageUrl: '',
    viewer: 'learner',
  },
);

// The text dial is plain text, so it never becomes markup.
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Fixed when the frame mounts, so "time ago" stays plausible.
const now = Date.now();

const comment = computed(() => ({
  id: 9811,
  description: `<p>${escapeHtml(props.text)}</p>`,
  created_at: new Date(now - props.hoursAgo * 3_600_000).toISOString(),
  user: { id: 202, username: props.username, metadata: { image_url: props.imageUrl || null } },
}));

// The copied component reads `this.$auth`, the app's global, and its children may call useNuxtApp(), so both answer
// with the chosen viewer; the key below remounts the component when the viewer changes.
const globals = getCurrentInstance()!.appContext.config.globalProperties;
const auth = computed(() => createAuth(props.viewer));
watchEffect(() => {
  globals.$auth = auth.value;
});
provide(NUXT_APP_KEY, {
  ...useNuxtApp(),
  get $auth() {
    return auth.value;
  },
});
</script>

<template>
  <Comment :key="viewer" :comment="comment" />
</template>
