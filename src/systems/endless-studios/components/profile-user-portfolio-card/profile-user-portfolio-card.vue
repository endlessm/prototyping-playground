<!--
  The portfolio card: the app's own components/Profile/UserPortfolioCard.vue, copied unchanged. Screens import
  `~/components/Profile/UserPortfolioCard.vue` and give it a pull request and its contributions. Bare it has neither,
  so this file gives it a merged pull request on a learner's game, recognised twice for Engineering.
-->
<script setup lang="ts">
import { computed } from 'vue';
import UserPortfolioCard from '~/components/Profile/UserPortfolioCard.vue';
import gameBuilt from '~/assets/images/games/game-built.png';

const props = withDefaults(
  defineProps<{
    /** The pull request's title. */
    title?: string;
    /** Shows the Merged badge. */
    merged?: boolean;
    /** Shows the description. */
    withDescription?: boolean;
    /** Shows the recognition a mentor gave it. */
    recognised?: boolean;
  }>(),
  { title: 'Add a double jump', merged: true, withDescription: true, recognised: true },
);

const body = `The player can now jump a second time in the air, once per jump.

- Press **Space** again while falling
- Landing resets it`;

const github = (login: string) => ({ login, html_url: `https://github.com/${login}`, avatar_url: '' });

const pullRequest = computed(() => ({
  id: 7,
  merged: props.merged ? new Date(Date.now() - 3 * 86_400_000).toISOString() : '',
  title: props.title,
  closed_at: new Date(Date.now() - 3 * 86_400_000).toISOString(),
  pull_request_url: 'https://github.com/endless-studios/pixel-quest/pull/14',
  pull_request_number: 14,
  data: { id: 14, body: props.withDescription ? body : '', base: { repo: { name: 'pixel-quest', owner: { avatar_url: '' } } } },
  project: { slug: 'pixel-quest', name: 'Pixel Quest', thumbnail_image_url: gameBuilt },
  contributors: [
    { id: 1, user: { username: 'ana.learner', metadata: { avatar_url: '' } }, github_user: github('ana-souza') },
    { id: 2, user: { username: 'leo.costa', metadata: { avatar_url: '' } }, github_user: github('leocosta') },
  ],
}));

const contributions = computed(() =>
  props.recognised
    ? [
        { id: 1, contribution_type: 'engineering' },
        { id: 2, contribution_type: 'engineering' },
        { id: 3, contribution_type: 'game_design' },
      ]
    : [],
);
</script>

<template>
  <!-- The Portfolio page gives it the content column's width. -->
  <UserPortfolioCard class="w-[40rem]" :pull-request="pullRequest as never" :contributions="contributions as never" />
</template>
