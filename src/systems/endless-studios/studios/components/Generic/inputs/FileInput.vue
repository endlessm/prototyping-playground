<template>
  <div class="flex items-center">
    <div
      class="h-full w-full flex justify-center items-center border-1 border-dashed border-gray-200"
      @click="chooseFiles"
    >
      <p>
        {{ fileName || title }}
      </p>
    </div>
    <input
      :id="`file-picker-${id}`"
      ref="filePicker"
      type="file"
      hidden
      :accept="formates"
      @change="onSelectImage"
    />
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    isOnlyImages: {
      type: Boolean,
      required: false,
      default: false,
    },
    acceptedFormate: {
      type: String,
      required: false,
      default: '',
    },
    modelValue: {
      type: Object,
      required: false,
      default: undefined,
    },
  },
  emits: ['update:modelValue', 'input'],
  data() {
    return {
      fileName: '',
    }
  },
  computed: {
    formates() {
      if (this.acceptedFormate !== '') {
        return this.acceptedFormate
      } else if (this.isOnlyImages) {
        return '.png, .jpg, .jpeg,'
      }
      return ''
      // return '.pdf, .doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    },
  },
  watch: {
    modelValue: {
      immediate: true,
      handler(value) {
        this.fileName = value?.name || ''
        if (!value && this.$refs.filePicker) {
          this.$refs.filePicker.value = ''
        }
      },
    },
  },
  methods: {
    chooseFiles() {
      document.getElementById(`file-picker-${this.id}`)?.click()
    },

    onSelectImage(e) {
      const file = e.target.files[0]
      if (file) {
        this.fileName = file.name
        this.$emit('update:modelValue', file)
        this.$emit('input', file)
      }
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.bttn {
  @apply font-bold text-button leading-button rounded-lg;
  padding: 15px 0px;
  &:focus {
    outline: 0 !important;
  }
}
.bttn__img {
  @apply flex py-2.5 px-4 items-center text-gray-secondry border border-gray-6 rounded-3xl hover:bg-gray-button-hover;
}
</style>
