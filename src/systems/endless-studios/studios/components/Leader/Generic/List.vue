<template>
  <div class="list">
    <table
      :class="`w-full ${
        columnsWidth ? '' : 'table-layout'
      } max-sm:w-unset ${tableClasses}`"
    >
      <tr v-if="columnsWidth" class="border-b border-gray-8">
        <th
          v-for="(columnName, index) in columnNames"
          :key="`${columnName}-${index}`"
          class="px-2 pb-5 list__title"
          :class="columnsWidth[index]"
        >
          <template v-if="typeof columnName === 'string'">
            {{ columnName }}
          </template>
          <template v-else>
            <component :is="columnName.icon" />
          </template>
        </th>
        <th v-if="deletable" class="w-20 px-2 pb-5 list__title text-center">
          {{ $t('delete') }}
        </th>
        <th
          v-if="showOptionsColumn"
          class="w-20 px-2 pb-5 list__title text-center"
        >
          {{ $t('options') }}
        </th>
      </tr>

      <tr v-else class="border-b border-gray-8">
        <th
          v-for="columnName in columnNames"
          :key="columnName"
          class="px-2 pb-5 list__title"
        >
          <template v-if="typeof columnName === 'string'">
            {{ columnName }}
          </template>
          <template v-else>
            <component :is="columnName.icon" />
          </template>
        </th>
        <th v-if="deletable" class="w-20 px-2 pb-5 list__title text-center">
          {{ $t('delete') }}
        </th>
      </tr>

      <tr
        v-for="(item, itemIndex) in items"
        :id="`edit-${item[testIdName]}`"
        :key="item.id"
        :class="`${itemIndex !== items.length ? 'border-b' : ''} ${
          editable ? 'cursor-pointer hover:bg-gray-4' : ''
        } align-top border-gray-8 tr-table`"
        @click="$emit('edit', item, isMine)"
      >
        <td
          v-for="(dataColumnArray, index) in dataColumns"
          :key="item.id + index"
          class="px-2 py-5 table-cell align-middle"
          :class="`${dataColumnArray}`"
        >
          <p
            v-for="(dataColumn, dataColumnIndex) in dataColumnArray"
            :key="item.id + dataColumn"
            :class="`${
              getColumnStyle(index) === 'dark' ? 'list__item' : 'list__date'
            }
              ${
                dataColumnIndex == 0
                  ? `${
                      dataColumn === 'content' || dataColumn === 'type'
                        ? 'custom-truncate'
                        : 'truncate'
                    }`
                  : 'mt-1.5 list__subItem truncate'
              } `"
          >
            <template v-if="Array.isArray(item[dataColumn])">
              {{ item[dataColumn].join(', ') }}
            </template>
            <template v-else-if="item[dataColumn] && item[dataColumn].username">
              <section class="flex items-center gap-4">
                <img
                  v-if="item[dataColumn].image_url"
                  class="h-7 w-7 rounded-full object-cover"
                  :src="resolveImage(item[dataColumn].image_url)"
                  alt=""
                />
                <span class="font-semibold text-sm">{{
                  item[dataColumn].username
                }}</span>
              </section>
            </template>
            <template v-else-if="typeof item[dataColumn] === 'boolean'">
              {{ item[dataColumn] ? '&check;' : '' }}
            </template>
            <template v-else>
              {{ !item[dataColumn] ? '-' : item[dataColumn] }}
            </template>
          </p>
        </td>

        <th v-if="deletable" class="align-middle w-1/6 sm:w-1/12">
          <div
            class="w-fit mx-auto flex justify-center p-3 rounded-full hover:bg-white"
            @click.stop="$emit('delete', item.id)"
          >
            <img
              :datatest="`delete-${item[testIdName]}`"
              src="~/assets/images/Icons/trash-icon.svg"
              alt=""
            />
          </div>
        </th>
        <th v-if="showOptionsColumn">
          <section
            v-if="rowMenuItems(item).length"
            class="w-fit mx-auto flex justify-center p-3 rounded-full"
          >
            <UDropdownMenu
              :items="rowMenuItems(item)"
              :content="{
                side: itemIndex + 1 === items.length ? 'top' : 'bottom',
                align: optionsMenuAlign,
              }"
            >
              <UButton
                icon="i-lucide-ellipsis"
                color="neutral"
                variant="ghost"
                @click.stop
              />
            </UDropdownMenu>
          </section>
        </th>
      </tr>
    </table>
  </div>
</template>

<script>
import Likes from '~/components/SVG/shared/Likes.vue'
import Comments from '~/components/SVG/shared/Comments.vue'
export default {
  components: {
    Likes,
    Comments,
  },
  props: {
    items: {
      type: Array,
      required: true,
    },
    columnNames: {
      type: Array,
      required: true,
    },
    dataColumns: {
      type: Array,
      required: true,
    },
    columnsWidth: {
      type: Array,
      default: () => [],
    },
    columnStylePattern: {
      type: String,
      default: 'all-light',
      validator: (value) => {
        return ['zebra', 'all-light', 'all-dark', 'emphasized-first'].includes(
          value,
        )
      },
    },
    editable: {
      type: Boolean,
      required: false,
      default: false,
    },
    deletable: {
      type: Boolean,
      required: false,
      default: false,
    },
    testIdName: {
      type: String,
      required: false,
      default: '',
    },
    actions: {
      type: Array,
      required: false,
      default: () => [],
    },
    isMine: {
      type: Boolean,
      required: false,
      default: false,
    },
    tableClasses: {
      type: String,
      default: '',
    },
    options: {
      type: Array,
      default: () => [],
    },
    // Which of the options one row offers, where a listing mixes rows the
    // viewer owns with rows they only read.
    rowOptions: {
      type: Function,
      default: null,
    },
    optionsMenuAlign: {
      type: String,
      default: 'end',
      validator: (value) => ['start', 'center', 'end'].includes(value),
    },
  },
  emits: ['edit', 'delete', 'optionSelected'],
  computed: {
    // A column no row can fill is noise for a viewer who owns none of them.
    showOptionsColumn() {
      return this.items.some((item) => this.rowMenuItems(item).length > 0)
    },
  },
  methods: {
    getColumnStyle(index) {
      switch (this.columnStylePattern) {
        case 'zebra':
          return index % 2 === 0 ? 'dark' : 'light'
        case 'emphasized-first':
          return index === 0 ? 'dark' : 'light'
        case 'all-dark':
          return 'dark'
        case 'all-light':
        default:
          return 'light'
      }
    },
    openLink(link) {
      window.open(link, '_blank')
    },
    rowMenuItems(item) {
      const options = this.rowOptions ? this.rowOptions(item) : this.options
      return options.map((option) => ({
        label: option?.label ?? option,
        onSelect: () =>
          this.$emit('optionSelected', {
            option: option?.id ?? option,
            item,
          }),
      }))
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.list {
  @apply w-full h-fit p-10 bg-white border border-gray-8 rounded-3xl overflow-y-auto;
}
.list__title {
  @apply font-semibold text-title leading-title text-left text-black-title capitalize;
  letter-spacing: -0.5px;
}
.list__item {
  max-width: 300px;
  @apply font-normal text-title leading-title text-black-title2;
  letter-spacing: -0.5px;
  @media (width <= 480px) {
    max-width: 100px;
  }
}
.list__subItem {
  @apply font-normal text-button leading-button text-gray-light;
}
.list__date {
  @apply font-light text-button leading-button text-gray-500;
}

.th-content {
  word-wrap: break-word;
}

.custom-truncate {
  overflow: hidden;
  display: -webkit-box;
  word-break: break-word;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
.table-layout {
  table-layout: fixed;
}

.multiline-truncate {
  max-height: 40px;
  overflow: hidden;
}
.test {
  svg {
    path {
      color: blue !important;
    }
  }
}

.tr-table:last-child {
  border: none;
}

.notes p {
  max-width: 300px;
}
</style>
