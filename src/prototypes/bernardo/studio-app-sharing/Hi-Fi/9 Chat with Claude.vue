<!-- @studio-id 8k7pvdxps3cv3fpd -->
<!-- Claude beside the screen, the app's own chat. It sees what's open, makes the next version instead of overwriting the open one, and offers what the screen suggests (open comments). Click the suggestion to play one exchange. -->
<script setup lang="ts">
import AppWindow from '../_hifi/AppWindow.vue'
import ClaudeChat from '../_hifi/ClaudeChat.vue'
</script>

<template>
  <AppWindow share="changes" :changes="1" version="v03">
    <template #chat>
      <ClaudeChat />
    </template>
  </AppWindow>
</template>
