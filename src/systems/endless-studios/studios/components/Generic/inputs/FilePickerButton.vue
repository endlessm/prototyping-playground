<template>
  <div class="flex items-center">
    <button class="bttn bttn__img mr-3" type="button" @click="chooseFiles">
      <img
        class="mr-2"
        src="~/assets/images/Icons/plus-with-circle.svg"
        alt=""
      />
      {{ title }}
    </button>
    <input
      :id="`file-picker-${id}`"
      type="file"
      hidden
      :accept="formates"
      @change="onSelectImage"
    />
    <p class="w-5/12 truncate">{{ fileName }}</p>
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
    file: {
      type: Object,
      required: false,
      default: undefined,
    },
  },
  emits: ['input'],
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
        return '.png, .jpg, .jpeg, .webp'
      }
      return ''
      // return '.pdf, .doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    },
  },
  mounted() {
    if (this.file) {
      this.fileName = this.file.name
    }
  },
  methods: {
    chooseFiles() {
      document.getElementById(`file-picker-${this.id}`)?.click()
    },

    onSelectImage(e) {
      const file = e.target.files[0]
      this.fileName = file.name
      this.$emit('input', file)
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
