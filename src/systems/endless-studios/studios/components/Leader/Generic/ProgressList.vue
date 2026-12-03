<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import type { TableColumn, TableRow } from '@nuxt/ui'
import type { Column, SortingState } from '@tanstack/vue-table'
import UserCard from '~/components/Generic/UserCard.vue'
import type { TaskProgressItem } from '~/types/taskProgress'

const {
  userProgressList,
  loading = false,
  showEnrollmentCode = false,
  sortable = false,
} = defineProps<{
  userProgressList: TaskProgressItem[]
  loading?: boolean
  /** Program task progress only — projects do not expose signup_code. */
  showEnrollmentCode?: boolean
  sortable?: boolean
}>()

const emit = defineEmits<{ edit: [item: TaskProgressItem] }>()

const sorting = defineModel<SortingState>('sorting', { default: () => [] })

const { t } = useI18n()
const dayjs = useDayjs()
const UButton = resolveComponent('UButton')

const taskProgressStates: Record<string, string> = {
  unassigned: 'Unassigned',
  inprogress: 'In Progress',
  testing: 'Testing',
  complete: 'Completed',
  inreview: 'In Review',
}

const updateTypes: Record<string, string> = {
  assigned: t('task_started'),
  inreview: t('submitted_for_completion'),
  needhelp: t('need_help'),
}

function sortableHeader(
  column: Column<TaskProgressItem, unknown>,
  label: string,
  defaultIcon: string,
) {
  const isSorted = column.getIsSorted()
  return h(UButton, {
    color: 'neutral',
    variant: 'ghost',
    label,
    icon: isSorted
      ? isSorted === 'asc'
        ? 'i-lucide-arrow-up-narrow-wide'
        : 'i-lucide-arrow-down-wide-narrow'
      : defaultIcon,
    class: '-mx-2.5',
    onClick: column.getToggleSortingHandler(),
  })
}

const columns = computed<TableColumn<TaskProgressItem>[]>(() => [
  { id: 'member', header: t('member'), enableSorting: false },
  {
    id: 'task_name',
    accessorFn: taskName,
    header: sortable
      ? ({ column }) =>
          sortableHeader(column, t('task'), 'i-lucide-arrow-up-narrow-wide')
      : t('task'),
    enableSorting: sortable,
  },
  ...(showEnrollmentCode
    ? [
        {
          id: 'signup_code',
          accessorKey: 'signup_code',
          header: sortable
            ? ({ column }: { column: Column<TaskProgressItem, unknown> }) =>
                sortableHeader(column, t('code'), 'i-lucide-arrow-up-down')
            : t('code'),
          enableSorting: sortable,
        },
      ]
    : []),
  { id: 'type', header: t('type'), enableSorting: false },
  {
    id: 'created_at',
    accessorKey: 'created_at',
    header: sortable
      ? ({ column }) =>
          sortableHeader(column, t('submitted'), 'i-lucide-arrow-up-down')
      : t('submitted'),
    enableSorting: sortable,
  },
  { id: 'status', header: t('status'), enableSorting: false },
])

function taskName(item: TaskProgressItem) {
  return (
    item.task_instance?.task?.name || item.group_task_instance?.task?.name || ''
  )
}

// Individual programs are modeled server-side as a one-person group.
function memberUser(item: TaskProgressItem) {
  const members = item.group_task_instance?.group?.members
  const soleMember = members?.length === 1 ? members[0]?.user : null
  return item.task_instance?.user || soleMember || null
}

function isNew(createDate: string) {
  const duration = calcTimeBetween(
    new Date().getTime(),
    new Date(createDate).getTime(),
  )
  switch (duration.unit) {
    case 'D':
      return duration.duration === 1
    case 'h':
      return true
    case 'm':
      return true
    default:
      return false
  }
}

function updateType(item: TaskProgressItem) {
  if (item.feedback_user_task_status_id === 'inprogress') {
    return t('progress_update')
  }
  return updateTypes[item.user_task_status_id || ''] || ''
}

function taskProgress(item: TaskProgressItem) {
  return taskProgressStates[
    item.task_instance?.user_task_status_id ||
      item.group_task_instance?.group_task_id_status_id ||
      0
  ]
}

function onRowSelect(_event: Event, row: TableRow<TaskProgressItem>) {
  emit('edit', row.original)
}

const slots = useSlots()
</script>

<template>
  <div class="p-6 bg-white border border-default rounded-3xl">
    <div v-if="slots.toolbar" class="flex flex-wrap justify-between gap-3 mb-4">
      <slot name="toolbar" />
    </div>
    <UTable
      v-model:sorting="sorting"
      :empty="t('no_tasks_updates')"
      :data="userProgressList"
      :columns="columns"
      :loading="loading"
      :sorting-options="{ manualSorting: true, enableSortingRemoval: false }"
      @select="onRowSelect"
    >
      <template #member-cell="{ row }">
        <UserCard
          v-if="memberUser(row.original)"
          :user="memberUser(row.original)!"
          :to="null"
        />
        <template v-else>
          {{ row.original.showing_user_or_group_name }}
        </template>
      </template>
      <template #task_name-cell="{ row }">
        {{ taskName(row.original) }}
      </template>
      <template #signup_code-cell="{ row }">
        {{ row.original.signup_code }}
      </template>
      <template #created_at-cell="{ row }">
        <div class="flex items-center gap-4">
          {{ dayjs(row.original.created_at).format('MMM D, HH:mm') }}
          <UBadge
            v-if="isNew(row.original.created_at)"
            color="info"
            variant="subtle"
            size="sm"
          >
            {{ t('new') }}
          </UBadge>
        </div>
      </template>
      <template #type-cell="{ row }">
        {{ updateType(row.original) }}
      </template>
      <template #status-cell="{ row }">
        {{ taskProgress(row.original) }}
      </template>
    </UTable>
  </div>
</template>
