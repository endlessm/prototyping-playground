<template>
  <div :id="id" class="fixed inset-0 z-50">
    <Transition name="fade" appear>
      <div
        v-if="visible"
        class="fixed inset-0"
        style="background: rgba(0, 0, 0, 0.6)"
        @click="close"
      ></div>
    </Transition>
    <Transition name="slide" appear>
      <div v-if="visible" class="absolute inset-0 bottom-0 panel">
        <div class="w-full h-full flex flex-col">
          <div class="w-full h-6 flex items-center justify-end" @click="close">
            <!-- close button on the outside of the panel for tablet and desktop -->
            <div
              class="flex justify-center items-center mr-5 w-5 h-5 cursor-pointer drop-shadow-md panel__close-btn"
            >
              <img
                id="task-modal-close-btn"
                src="~/assets/images/X-white.svg"
                class="w-3.5 h-3.5 cursor-pointer"
                alt=""
              />
            </div>
          </div>

          <div
            class="flex-1 bg-white w-full h-screen overflow-auto rounded-t-20"
          >
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import _ from 'lodash'

export default defineComponent({
  props: {
    id: {
      type: String,
      required: true,
    },
    open: {
      type: Boolean,
    },
  },
  emits: ['close'],
  data() {
    return {
      visible: true,
    }
  },

  mounted() {
    document.body.style.overflow = 'hidden'
  },

  beforeUnmount() {
    document.body.style.overflow = 'auto'
  },

  methods: {
    close() {
      this.visible = false
      _.delay(() => this.$emit('close'), 500)
    },
  },
})
</script>

<style scoped>
@reference "~/assets/css/main.css";
.panel__close-btn {
}

.fade-enter-active,
.fade-leave-active {
  @apply transition ease-in-out duration-500;
}

.fade-enter,
.fade-leave-to {
  @apply opacity-0;
}

.slide-enter-active,
.slide-leave-active {
  @apply transition transform ease-in-out duration-500;
}

.slide-enter,
.slide-leave-to {
  @apply translate-y-full;
}
</style>
