<!--
  The feed post: the app's own components/CommunityFeed/PostCard.vue, copied unchanged.
  Screens don't use this file: they import `~/components/CommunityFeed/PostCard.vue` and pass it a `post` object
  (the feed query's `ObjectFeed`). This file spreads that object into props of their own, so the component page and
  the Lab's Playground can fill it.
-->
<script setup lang="ts">
import { computed, getCurrentInstance, provide, watchEffect } from 'vue';
import gameShot from '~/assets/images/games/game-built.png';
import PostCard from '~/components/CommunityFeed/PostCard.vue';
import { createAuth } from '../../runtime/auth';
import { NUXT_APP_KEY, useNuxtApp } from '../../runtime/nuxt-app';

const props = withDefaults(
  defineProps<{
    /** The post's type, which labels its header. */
    postType?: 'question' | 'progress' | 'announcement' | 'tip' | 'random' | 'feedback';
    /** The author's username. */
    username?: string;
    /** The post's text. @mentions link to profiles. */
    text?: string;
    /** How many hours ago the post was made. */
    hoursAgo?: number;
    /** Shows a screenshot under the text. */
    image?: boolean;
    /** Comma-separated tags shown under the post, such as `pixel-art,level-design`. */
    tags?: string;
    /** How many people liked the post. */
    likes?: number;
    /** How many sample comments the post has, from 0 to 3. */
    comments?: number;
    /** Pins the post to the top of its feed. */
    pinned?: boolean;
    /** Offers Pin and Unpin in the post's menu to people who can moderate it. */
    enablePinning?: boolean;
    /** Links the post's source (Main Feed, a program, cohort or game) under the author's name. */
    showSourceLink?: boolean;
    /** Opens the comments panel, with the comment box, when the post first shows. */
    showCommentsFromStart?: boolean;
    /** Whether the viewer may comment: `not_member` hides the comment box, `restricted_partner` explains why Comment is off. */
    commentPermission?: 'allowed' | 'not_member' | 'restricted_partner';
    /** Whether the viewer may like: `restricted_partner` explains why Like is off. */
    likePermission?: 'allowed' | 'not_member' | 'restricted_partner';
    /** Who is signed in. Admins get Edit, Delete and Pin in the menu. A view chooses this with `system.user`. */
    viewer?: 'learner' | 'mentor' | 'admin';
  }>(),
  {
    postType: 'question',
    username: 'SunnyOtter512',
    text: 'How do you all keep your pixel art consistent? Do you use a fixed palette or pick colors as you go?',
    hoursAgo: 3,
    image: false,
    tags: '',
    likes: 2,
    comments: 2,
    pinned: false,
    enablePinning: false,
    showSourceLink: true,
    showCommentsFromStart: false,
    commentPermission: 'allowed',
    likePermission: 'allowed',
    viewer: 'learner',
  },
);

// The text dial is plain text, so it never becomes markup.
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Fixed when the frame mounts, so "time ago" labels stay plausible.
const now = Date.now();
const ago = (hours: number) => new Date(now - hours * 3_600_000).toISOString();

const priya = { id: 202, username: 'priya', metadata: { image_url: null } };
const braveFalcon = { id: 307, username: 'BraveFalcon77', metadata: { image_url: null } };
const sunnyOtter = { id: 302, username: 'SunnyOtter512', metadata: { image_url: null } };

const sampleComments = [
  { id: 9811, description: '<p>Pick one palette of about 16 colors and treat it as a rule. Lospec has good ones to start from.</p>', user: priya, hours: 2.5 },
  { id: 9812, description: '<p>I keep a swatch layer at the top of every sprite file so I never guess.</p>', user: braveFalcon, hours: 1.5 },
  { id: 9813, description: '<p>Thanks @priya, trying the Sweetie 16 palette now!</p>', user: sunnyOtter, hours: 0.5 },
];

const likers = [307, 309, 311, 312, 313, 314, 315, 316, 317, 318];

const post = computed(() => ({
  id: 9801,
  object_id: 4120,
  object_feed_type_id: props.postType,
  created_at: ago(props.hoursAgo),
  is_pinned: props.pinned,
  description: `<p>${escapeHtml(props.text)}</p>`,
  image_url: props.image ? gameShot : null,
  user: { id: 302, username: props.username, metadata: { image_url: null } },
  related_object: { resource_name: 'page', id: 1, name: 'Main Feed' },
  comments: sampleComments
    .slice(0, Math.max(0, Math.min(3, Math.round(props.comments))))
    .map(({ hours, ...comment }) => ({ ...comment, created_at: ago(Math.min(hours, props.hoursAgo)) })),
  likes: Array.from({ length: Math.max(0, Math.round(props.likes)) }, (_, index) => ({
    id: 9821 + index,
    user_id: likers[index % likers.length],
    like_type: 'THUMBS_UP',
  })),
  files: [],
  links: [],
  tags: props.tags || null,
  flagged_by_user: null,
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
  <PostCard
    :id="`post-${post.id}`"
    :key="`${viewer}-${showCommentsFromStart}`"
    :post="post"
    :enable-pinning="enablePinning"
    :show-source-link="showSourceLink"
    :show-comments-from-start="showCommentsFromStart"
    :comment-permission="commentPermission"
    :like-permission="likePermission"
  />
</template>
