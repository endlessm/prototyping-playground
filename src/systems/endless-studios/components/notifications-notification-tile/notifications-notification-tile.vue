<!--
  The notification tile: the app's own components/Notifications/NotificationTile.vue, copied unchanged. Screens don't
  use this file: Notifications/List.vue renders one tile per notification and passes it the `notification` object.
  This file spreads that object into props of their own, filled from the sample notifications the list's page uses
  (runtime/notification-samples.ts), so the component page and the Lab's Playground can fill it.
-->
<script setup lang="ts">
import { computed } from 'vue';
import NotificationTile from '~/components/Notifications/NotificationTile.vue';
import { sampleNotifications } from '../../runtime/notification-samples';

const props = withDefaults(
  defineProps<{
    /** The notification's heading. */
    title?: string;
    /** The notification's text, cut to two lines. */
    message?: string;
    /** What happened, which picks the small icon on the avatar. Task types open the task instead of a page. */
    type?:
      | 'newfeedbacktotaskupdate'
      | 'taskapproved'
      | 'taskdeadline'
      | 'newtask'
      | 'userjoinedproject'
      | 'projectnews'
      | 'newproject'
      | 'objectfeedcommentwasadded';
    /** How long ago it arrived, in minutes; the tile shows it as "4 minutes ago". */
    minutesAgo?: number;
    /** Whether the person has seen it. Unseen ones show a dot after the title. */
    isSeen?: boolean;
    /** The avatar's image address. Without one it shows the Endless logo. */
    imageUrl?: string;
  }>(),
  {
    title: 'New feedback on your task',
    message: 'Marco Lima left feedback on “Design your first level”. Take a look and keep going!',
    type: 'newfeedbacktotaskupdate',
    minutesAgo: 4,
    isSeen: false,
    imageUrl: undefined,
  },
);

const sample = sampleNotifications()[0]!.notification;

const notification = computed(() => ({
  ...sample,
  notification_type_id: props.type,
  title: props.title,
  message: props.message,
  image_url: props.imageUrl || null,
}));
const date = computed(() => new Date(Date.now() - props.minutesAgo * 60_000).toISOString());
</script>

<template>
  <NotificationTile :notification="notification" :date="date" :is-seen="isSeen" />
</template>
