<template>
  <nav
    class="flex items-center justify-between px-4 py-3 sm:px-6"
    aria-label="Pagination"
  >
    <div class="hidden sm:block"></div>
    <div class="flex flex-1 justify-between sm:justify-end">
      <button
        v-if="showPeviousBtn"
        class="relative inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-offset-0"
        @click="$emit('prev')"
      >
        Previous
      </button>
      <button
        v-if="shownextBtn"
        class="relative ml-3 inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:outline-offset-0"
        @click="$emit('next')"
      >
        Next
      </button>
    </div>
  </nav>
</template>

<script>
export default {
  props: {
    showPeviousBtn: {
      type: Boolean,
      require: false,
      default: true,
    },
    shownextBtn: {
      type: Boolean,
      require: false,
      default: true,
    },
  },
  emits: ['prev', 'next'],
}
</script>
