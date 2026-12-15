<!-- @studio-id r4jdc4hnyk7s22nt -->
<!-- @lofi -->
<!-- Claude beside the screen, the app's own chat. It sees what's open, makes the next version instead of overwriting the open one, and offers what the screen suggests (open comments). Click the suggestion to play one exchange. -->
<script setup lang="ts">
import AppWindow from '../_wire/AppWindow.vue'
import ClaudeChat from '../_wire/ClaudeChat.vue'
</script>

<template>
  <AppWindow share="changes" :changes="1" version="v03">
    <template #chat>
      <ClaudeChat />
    </template>
  </AppWindow>
</template>
