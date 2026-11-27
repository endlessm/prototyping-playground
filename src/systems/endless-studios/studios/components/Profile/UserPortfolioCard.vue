<script setup lang="ts">
import type { Contribution, PullRequest } from '~/types/user'
import profileImage from '~/assets/images/profile-pic.svg'
import MarkdownBody from '~/components/Generic/MarkdownBody.vue'
import ContributionTypeBadge from './ContributionTypeBadge.vue'

const { pullRequest, contributions } = defineProps<{
  pullRequest: PullRequest
  contributions: Contribution[]
}>()

const contributionsByType = computed(() =>
  contributions.reduce((result, contribution) => {
    const count = result.get(contribution.contribution_type) ?? 0
    result.set(contribution.contribution_type, count + 1)
    return result
  }, new Map()),
)
</script>

<template>
  <UCard>
    <section class="flex flex-col gap-6">
      <div class="flex flex-col gap-2 items-start">
        <UBadge
          v-if="pullRequest.merged"
          icon="i-lucide-git-merge"
          size="md"
          variant="soft"
          color="secondary"
          class="rounded-full"
        >
          {{ $t('merged') }}
        </UBadge>

        <h3 class="text-xl font-medium text-neutral-800">
          {{ pullRequest.title }}
          <NuxtLink
            :to="pullRequest.pull_request_url"
            target="blank"
            class="text-primary font-medium"
            >#{{ pullRequest.pull_request_number }}
          </NuxtLink>
        </h3>
      </div>

      <MarkdownBody
        v-if="pullRequest.data.body"
        :content="pullRequest.data.body"
      />

      <div v-if="contributionsByType.size" class="flex flex-col gap-2">
        <p class="text-muted text-xs font-medium uppercase">
          {{ $t('recognition_earned') }}
        </p>
        <div class="flex gap-4">
          <ContributionTypeBadge
            v-for="[contributionType, count] in contributionsByType"
            :key="contributionType"
            :contribution-type="contributionType"
            :count="count"
            size="sm"
          />
        </div>
      </div>
    </section>

    <template #footer>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <UAvatar
            v-if="pullRequest.project.thumbnail_image_url"
            :src="pullRequest.project.thumbnail_image_url"
            size="sm"
            class="rounded-md"
          />
          <NuxtLink
            :to="`/games/${pullRequest.project.slug}/`"
            class="text-xs font-semibold capitalize"
            >{{ pullRequest.project.name }}
          </NuxtLink>
          <span class="text-xs text-dimmed">
            {{ $dayjs(pullRequest.closed_at).format('MMM D, YYYY') }}
          </span>
        </div>
        <div class="flex -space-x-1">
          <NuxtLink
            v-for="(contributor, index) in pullRequest.contributors"
            :key="contributor.id"
            class="relative"
            :style="{
              zIndex: pullRequest.contributors.length - index,
            }"
            :to="
              contributor.user?.username
                ? `/profile/${contributor.user.username}/`
                : contributor.github_user.html_url
            "
          >
            <UTooltip
              :text="
                contributor.user?.username || contributor.github_user?.login
              "
            >
              <UAvatar
                :src="
                  contributor.github_user?.avatar_url ||
                  contributor.user?.metadata?.avatar_url ||
                  profileImage
                "
                size="sm"
              />
            </UTooltip>
          </NuxtLink>
        </div>
      </div>
    </template>
  </UCard>
</template>
