<template>
  <div class="filter">
    <div
      v-for="filter in filters"
      :id="filter.id"
      :key="filter.id"
      class="filter__item hover_effect"
      :class="{ 'filter__item-active': selectedFilter === filter.name }"
      @click="handleSelectFilter(filter)"
    >
      {{ filter.name }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    defaultFilter: {
      type: String,
      required: true,
    },
    filters: {
      type: Array,
      required: true,
    },
  },
  emits: ['selectFilter'],
  data() {
    return {
      selectedFilter: '',
    }
  },
  created() {
    this.selectedFilter = this.defaultFilter
  },
  methods: {
    handleSelectFilter(filter) {
      this.selectedFilter = filter.name
      this.$emit('selectFilter', filter.name)
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.hover_effect:hover {
  opacity: 0.8 !important;
}

.filter {
  overflow-x: auto; /* Hide horizontal scrollbar */
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  &::-webkit-scrollbar {
    display: none;
  }
  @apply flex flex-row items-center justify-start overflow-x-auto;
}

.filter__item {
  @apply text-center mr-2 rounded-2xl px-5 py-4 cursor-pointer bg-purple-3 text-purple-2 text-caption-1 font-bold whitespace-nowrap;
}

.filter__item-active {
  @apply bg-purple-primary text-white;
}
</style>
