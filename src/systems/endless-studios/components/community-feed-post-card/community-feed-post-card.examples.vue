<!--
  The feed post's examples: a question with comments, a progress update with an image and tags, a pinned
  announcement, and the permission states.
-->
<script setup lang="ts">
import { Example } from '#studio/examples';
import CommunityFeedPostCard from './community-feed-post-card.vue';
</script>

<template>
  <Example name="Default">
    <CommunityFeedPostCard
      post-type="question"
      username="SunnyOtter512"
      text="How do you all keep your pixel art consistent? Do you use a fixed palette or pick colors as you go?"
      :hours-ago="3"
      :likes="2"
      :comments="2"
      viewer="learner"
    />
  </Example>

  <Example name="ProgressWithImage">
    <CommunityFeedPostCard
      post-type="progress"
      text="Lantern Keeper now has its first full level! The lighthouse climb took three tries to get the jumps right."
      image
      tags="platformer,level-design,pixel-art"
      :likes="5"
      :comments="0"
    />
  </Example>

  <Example name="CommentsOpen">
    <CommunityFeedPostCard :comments="3" show-comments-from-start />
  </Example>

  <Example name="PinnedAnnouncement">
    <CommunityFeedPostCard
      post-type="announcement"
      username="alex.admin"
      text="Game Jam week starts Monday! The theme is Light in the dark."
      tags="gamejam"
      pinned
      enable-pinning
      :comments="0"
      viewer="admin"
    />
  </Example>

  <Example name="RestrictedPartner">
    <CommunityFeedPostCard comment-permission="restricted_partner" like-permission="restricted_partner" />
  </Example>
</template>
