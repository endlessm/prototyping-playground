<template>
  <div class="w-full grid grid-cols-12 gap-x-6">
    <section class="flex flex-col gap-y-6 col-span-3 tablet-max:hidden">
      <section class="loading-animation h-40 w-full rounded-2xl"></section>
    </section>

    <section class="col-span-6 tablet-max:col-span-12">
      <section class="loading-animation h-96 w-full rounded-2xl"></section>
    </section>

    <section class="flex flex-col gap-y-6 col-span-3 tablet-max:hidden">
      <section class="loading-animation h-40 w-full rounded-2xl"></section>
    </section>
  </div>
</template>

<script>
export default {
  name: 'FeedLayoutSkeleton',
}
</script>

<style scoped>
.loading-animation {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
