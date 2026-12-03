<template>
  <nav class="nav">
    <a
      v-for="tab in tabs"
      :id="tab.id"
      :key="tab.id"
      class="nav-link"
      :class="{ active: tab.id === currentTab }"
      @click="changeTab(tab)"
    >
      {{ tab.name }}
      <span v-if="tab.id === currentTab" class="nav-border" />
    </a>
  </nav>
</template>

<script>
export default {
  props: {
    currentTab: {
      type: String,
      required: true,
    },
    tabs: {
      type: Array,
      required: true,
    },
  },
  emits: ['changeCurrentTab'],
  methods: {
    changeTab(tab) {
      this.$emit('changeCurrentTab', tab)
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.nav {
  column-gap: 55px;
  @variant max-tablet {
    flex-wrap: nowrap;
    padding-left: 34px;
  }
}
.nav-link {
  padding: 0;
  padding-bottom: 17px;
  position: relative;
  cursor: pointer;
}
.active {
  font-weight: bold;
  color: #1b1b1b;
}
.nav-border {
  background: #f76e40;
  border-radius: 19px 19px 0px 0px;
  height: 4px;
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 0;
}
a {
  font-style: normal;
  font-weight: normal;
  font-size: 16px;
  @variant max-tablet {
    font-size: 13px;
  }
  line-height: 19px;
  color: #6e7785;
}
</style>
