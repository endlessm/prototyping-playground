<template>
  <div class="input-section">
    <section class="flex gap-2">
      <p v-if="title" :class="`input-section__title ${titleStylingClass}`">
        {{ title }}
      </p>
      <UTooltip
        v-if="questionMark"
        :text="questionMarkMessage"
        :content="{ side: 'top' }"
      >
        <img
          class="mark-icon mt-px cursor-pointer"
          src="~/assets/images/Icons/question-mark.svg"
        />
      </UTooltip>
    </section>
    <section
      :class="`${inputContainerClasses} ${disabled ? 'input-disabled' : ''}`"
      class="flex gap-x-1 items-center custom-input-container"
    >
      <span v-if="url" class="font-normal">{{ urlType }}://</span>
      <input
        :id="id"
        :disabled="disabled"
        :value="cleanURL"
        :class="`input-section__field without_ampm ${classes}`"
        :type="type"
        :placeholder="placeholder"
        :min="min"
        @input="validateInput($event)"
        @blur="propagateBlur($event)"
        @mouseleave="$emit('mouseleave', $event)"
        @focus="$emit('focus', null)"
        @keypress="restrictCharacters ? restrictChars($event) : null"
      />
    </section>
    <p v-if="hint" class="font-thin hint">{{ hint }}</p>
    <p v-if="description" class="input-section__field__description">
      {{ description }}
    </p>
    <p v-if="errorMessage" class="input-section__field__error">
      <i class="ml-2 mr-1 far fa-times-circle text-red-800"></i>
      {{ errorMessage }}
    </p>
  </div>
</template>

<script>
export default {
  props: {
    titleStylingClass: { type: String, default: '' },
    hint: {
      type: String,
      required: false,
      default: '',
    },
    id: {
      type: String,
      required: true,
    },
    modelValue: {
      type: undefined,
      required: false,
      default: '',
    },
    placeholder: {
      type: String,
      required: false,
      default: '',
    },
    type: {
      type: String,
      required: false,
      default: 'text',
    },
    min: {
      type: null,
      required: false,
      default: 0,
    },
    title: {
      type: String,
      required: false,
      default: '',
    },
    description: {
      type: String,
      required: false,
      default: '',
    },
    errorMessage: {
      type: String,
      required: false,
      default: '',
    },
    classes: {
      type: String,
      required: false,
      default: '',
    },
    url: {
      type: Boolean,
      default: false,
    },
    urlType: {
      type: String,
      default: 'https',
    },
    restrictCharacters: {
      type: Boolean,
      default: false,
    },
    inputContainerClasses: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    questionMark: {
      type: Boolean,
      default: false,
    },
    questionMarkMessage: {
      type: String,
      default: '',
    },
    allowSpecialChars: {
      type: Array,
      default: () => [''],
    },
  },
  emits: ['update:modelValue', 'input', 'blur', 'mouseleave', 'focus'],
  computed: {
    cleanURL() {
      if (
        this.url &&
        (this.modelValue?.includes('http://') ||
          this.modelValue?.includes('https://'))
      ) {
        return this.modelValue.replace(`${this.urlType}://`, '')
      }
      return this.modelValue
    },
  },
  methods: {
    validateInput(e) {
      const { target } = e
      let input = target.value.replace(`${this.urlType}://`, '')
      if (this.url && input === '') {
        this.$emit('update:modelValue', '')
        this.$emit('input', '')
      } else if (this.url) {
        input = `${this.urlType}://${input}`
        this.$emit('update:modelValue', input)
        this.$emit('input', input)
      } else if (this.type !== 'number') {
        this.$emit('update:modelValue', target.value)
        this.$emit('input', target.value)
      } else if (this.type === 'number' && target.value.length) {
        this.$emit('update:modelValue', target.value)
        this.$emit('input', target.value)
      }
    },
    propagateBlur(e) {
      const { target } = e
      let input = target.value.replace(`${this.urlType}://`, '')
      if (this.url && input === '') {
        this.$emit('blur', '')
      } else if (this.url) {
        input = `${this.urlType}://${input}`
        this.$emit('blur', input)
      } else if (this.type !== 'number') {
        this.$emit('blur', target.value)
      } else if (this.type === 'number' && target.value.length) {
        this.$emit('blur', target.value)
      }
    },

    restrictChars($event) {
      const allowedSpecialChars = this.allowSpecialChars.join('')
      const regex = new RegExp(`^[0-9a-zA-Z${allowedSpecialChars}]$`)
      if (!regex.test($event.key)) {
        $event.preventDefault()
      }
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.input-section {
  width: 100%;
  .custom-input-container {
    @apply w-full px-3 py-4 rounded-lg border font-medium text-caption-1 leading-caption-1 text-gray-light;
  }
  .custom-input-container.search {
    max-width: 250px;
    padding-right: 40px !important;
    background-repeat: no-repeat;
    background-position: right 12px bottom 50%;
    background-image: url('~/assets/images/Icons/magnifying.svg');
  }
}
.input-section__margin-right {
  @apply mr-8;
  @variant max-xsm {
    @apply mr-0;
  }
}
.input-section__title {
  @apply mb-2 font-medium text-caption-2 leading-caption-2 text-gray-light;
}
.input-section__field {
  @apply w-full font-medium text-caption-1 leading-caption-1 text-gray-light;
  &:focus {
    outline: 0;
  }
  &::placeholder {
    @apply font-thin text-gray-light;
  }
}
.input-section__field__description {
  @apply font-thin text-body-small leading-body-small text-gray-300;
}
.input-section__field__error {
  @apply font-thin text-body-small leading-body-small text-red-800;
}

.hint {
  color: #6e7785;
  font-size: 10px;
}
.black-narrow-spaced {
  color: #585866;
  margin-bottom: 14px;

  & + input {
    background-color: #f8f8f8;
  }
}
.without_ampm::-webkit-datetime-edit-ampm-field {
  display: none;
}
input[type='time']::-webkit-clear-button {
  -webkit-appearance: none;
  -moz-appearance: none;
  -o-appearance: none;
  -ms-appearance: none;
  appearance: none;
  margin: -10px;
}

.input-disabled {
  background-color: #e4e4e47f;
}

.mark-icon {
  width: 12px;
  height: 12px;
}
</style>
