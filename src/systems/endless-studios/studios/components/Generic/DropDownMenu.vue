<template>
  <div ref="ddlContainer">
    <div class="relative">
      <div class="cursor-pointer" @click="toggleDDL">
        <slot name="ddl_btn" />
      </div>

      <div v-if="showDDL" ref="ddl">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  emits: ['opened'],
  data() {
    return {
      showDDL: false,
    }
  },

  mounted() {
    document.addEventListener('click', this.onDocumentClick)
  },

  beforeUnmount() {
    document.removeEventListener('click', this.onDocumentClick)
  },

  methods: {
    toggleDDL() {
      this.$emit('opened')
      this.showDDL = !this.showDDL
    },
    onDocumentClick(e) {
      if (!this.$refs?.ddlContainer?.contains(e.target)) {
        this.close()
      }
    },
    close() {
      this.showDDL = false
    },
  },
}
</script>
