<script setup lang="ts">
import { domains } from '../_kit/tokens'
import { community } from './r3-content'

// One contributor's post, as a social feed would show it: who, what they made for the game, and its credit.
const post = community.post
const domain = domains[post.domain]
</script>

<template>
  <article class="cpost" :aria-label="`A post by ${post.name}`">
    <header class="cpost-head">
      <img class="cpost-face" :src="post.face" alt="" width="34" height="34" />
      <p class="cpost-who">
        <span class="cpost-name">{{ post.name }}</span>
        <span class="cpost-meta">{{ post.meta }}</span>
      </p>
      <span class="cpost-tag" :style="{ background: domain.soft, color: domain.ink }">{{ post.tag }}</span>
    </header>
    <p class="cpost-text">{{ post.text }}</p>
    <div class="cpost-art">
      <img :src="post.art" :alt="post.artAlt" width="60" height="72" />
    </div>
    <footer class="cpost-foot">
      <span class="cpost-count">
        <UIcon name="i-lucide-heart" class="size-3.5" aria-hidden="true" />
        <span class="sr-only">Likes: </span>{{ post.likes }}
      </span>
      <span class="cpost-count">
        <UIcon name="i-lucide-message-circle" class="size-3.5" aria-hidden="true" />
        <span class="sr-only">Replies: </span>{{ post.replies }}
      </span>
      <span class="cpost-credit">
        <UIcon name="i-lucide-check" class="size-3.5" aria-hidden="true" />{{ post.credit }}
      </span>
    </footer>
  </article>
</template>

<style scoped>
.cpost {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 8px 16px -12px #0f172a33;
}

.cpost-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.cpost-face {
  width: 34px;
  height: 34px;
  flex: none;
  border-radius: 999px;
  object-fit: cover;
}

.cpost-who {
  display: grid;
  min-width: 0;
  flex: 1;
  margin: 0;
}

.cpost-name {
  color: var(--ui-text-highlighted);
  font-size: 14px;
  font-weight: 700;
  line-height: 18px;
}

.cpost-meta {
  overflow: hidden;
  color: #64748b;
  font-size: 12px;
  line-height: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cpost-tag {
  flex: none;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
}

.cpost-text {
  margin: 0;
  color: #334155;
  font-size: 14px;
  line-height: 20px;
}

.cpost-art {
  display: flex;
  height: 84px;
  flex: none;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  border-radius: 10px;
  background: #e9fbfc;
}

/* Pixel art: its pixels stay square when it is drawn larger than its file. */
.cpost-art img {
  display: block;
  width: 60px;
  height: 72px;
  image-rendering: pixelated;
}

.cpost-foot {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #64748b;
  font-size: 12px;
  line-height: 16px;
}

.cpost-count,
.cpost-credit {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.cpost-credit {
  margin-left: auto;
  color: #007f45;
  font-weight: 600;
}
</style>
