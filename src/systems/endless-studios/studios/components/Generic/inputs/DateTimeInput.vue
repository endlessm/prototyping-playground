<template>
  <div class="input-section">
    <p v-if="title" class="input-section__title">{{ title }}</p>
    <VueDatePicker
      :id="id"
      v-model="date"
      :model-type="modelType"
      :timezone="timezone"
      :start-time="startTime"
      :disabled="disabled"
      :format-locale="formatLocale"
      :enable-time-picker="!onlyDate"
      :placeholder="placeholder"
      :format="onlyDate ? 'PP' : 'PPpp'"
      :flow="onlyDate ? ['year', 'month', 'calendar'] : undefined"
      :auto-apply="onlyDate ? true : undefined"
      @update:model-value="handleUpdate"
      @blur="$emit('blur', $event)"
    />
    <p v-if="errorMessage" class="input-section__field__error">
      <i class="ml-2 mr-1 far fa-times-circle text-red-800"></i>
      {{ errorMessage }}
    </p>
  </div>
</template>

<script>
import { getDateLocale } from '~/plugins/custom/dateLocales'
export default {
  props: {
    id: {
      type: String,
      required: true,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '',
    },
    modelValue: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      required: true,
    },
    errorMessage: {
      type: String,
      default: '',
      required: false,
    },
    onlyDate: {
      type: Boolean,
      required: false,
      default: false,
    },
    // Use `yyyy-MM-dd` for calendar dates (birthdays) so the value stays a
    // date string with no timezone. Keep `iso` for DateTimeStr fields.
    modelType: {
      type: String,
      required: false,
      default: 'iso',
    },
    timezone: {
      type: String,
      required: false,
    },
    // The time the picker starts at when a fresh date is chosen.
    startTime: {
      type: Object,
      required: false,
      default: undefined,
    },
  },
  emits: ['update:modelValue', 'input', 'blur'],
  data() {
    return {
      date: this.modelValue,
    }
  },
  computed: {
    formatLocale() {
      return getDateLocale(this.$i18n.locale)
    },
  },
  watch: {
    modelValue(newvalu) {
      this.date = newvalu
    },
  },
  methods: {
    handleUpdate(value) {
      this.$emit('update:modelValue', value)
      this.$emit('input', value)
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.input-section {
  width: 100%;
  &:deep(.dp__input) {
    font-size: 13px;
    border-width: 1px;
    border-color: #808191;
    font-weight: 500;
    line-height: 18px;
    padding-top: 1rem;
    padding-right: 0.75rem;
    padding-bottom: 1rem;
    border-radius: 0.5rem;
    color: #808191;
    background-color: white;
    &::placeholder {
      color: #808191 !important;
      opacity: 1;
    }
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
.input-section__field__error {
  @apply font-thin text-body-small leading-body-small text-red-800;
}
</style>
