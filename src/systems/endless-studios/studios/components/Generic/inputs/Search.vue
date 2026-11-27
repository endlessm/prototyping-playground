<script setup lang="ts">
const model = defineModel<string>()
</script>

<template>
  <input
    id="search-input"
    v-model="model"
    class="w-[200px] outline-none max-xsm:py-3 py-4.25 px-3 rounded-lg border font-medium text-caption-1 leading-caption-1 text-gray-light"
    type="text"
    name="searchinput"
    placeholder="Search..."
  />
</template>
