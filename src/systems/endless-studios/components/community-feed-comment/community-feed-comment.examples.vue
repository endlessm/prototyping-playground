<!--
  The comment's examples: a short tip, a mention, a long playtest note, and what an admin sees.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import CommunityFeedComment from './community-feed-comment.vue';
</script>

<template>
  <Example name="Default">
    <CommunityFeedComment
      username="priya"
      text="Pick one palette of about 16 colors and treat it as a rule. Lospec has good ones to start from."
      :hours-ago="2"
      viewer="learner"
    />
  </Example>

  <Example name="WithMention">
    <CommunityFeedComment
      username="SunnyOtter512"
      text="Thanks @priya, trying the Sweetie 16 palette now! Will post the new sprites tonight."
      :hours-ago="5"
    />
  </Example>

  <Example name="LongComment">
    <CommunityFeedComment
      username="BraveFalcon77"
      text="Love the lighthouse level. Two things from my playtest: the third jump after the checkpoint is hard to read because the platform blends into the background, and I didn’t notice the lantern refills until my second try. Maybe a small glow or a sound when you pass one?"
      :hours-ago="26"
    />
  </Example>

  <Example name="AdminCanDelete">
    <CommunityFeedComment username="BraveFalcon77" text="Great level, the storm looks amazing." viewer="admin" />
  </Example>
</template>
