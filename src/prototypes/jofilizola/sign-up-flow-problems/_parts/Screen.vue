<script setup lang="ts">
import AccountFrame from './AccountFrame.vue'
import AccountScreen from './AccountScreen.vue'
import AppError from './AppError.vue'
import EmailFrame from './EmailFrame.vue'
import HomeStandIn from './HomeStandIn.vue'
import house from './art/threadbare-blue-house.svg'
import tree from './art/threadbare_tree_patches.svg'
import tower from './art/threadbare-terms-tower.svg'
import key from './art/set-password.svg'
import cat from './art/age-restricted-cat.svg'
import knitwitch from './art/knitwitch_idle.svg'
import shield from './art/shield.svg'
import google from './art/google.svg'
import microsoft from './art/microsoft.svg'
import github from './art/github.svg'
import HaveAccount from './HaveAccount.vue'
import { AFTER, SAMPLE, pick, type L } from './copy'

// One proposed screen of the account service, the app or an email, by name. Its buttons and links emit an action
// (next, login, changeDob…); the flow decides where each one goes. Not a screen of its own.
export type ScreenName =
  | 'options' | 'dob' | 'confirmAge' | 'safety' | 'tooYoung' | 'terms' | 'email' | 'profile' | 'verify'
  | 'verifyEmail' | 'welcomeEmail' | 'ownerEmail' | 'phone' | 'login' | 'reset' | 'error' | 'blocked'
  | 'disabled' | 'aborted' | 'home' | 'homeSignedIn'
export type ScreenOpts = {
  badCode?: boolean
  invalid?: boolean
  teen?: boolean
  provider?: boolean
  variant?: 'signup' | 'login'
  alert?: 'exists'
  toast?: 'joined' | 'failed'
}
const props = withDefaults(defineProps<{ screen: ScreenName; opts?: ScreenOpts }>(), { opts: () => ({}) })
const emit = defineEmits<{ act: [action: string] }>()
const go = (action: string) => emit('act', action)

const { locale } = useI18n()
const t = (s: L) => pick(s, locale.value)
const lang = computed(() => (locale.value === 'es' ? 'es' : 'en'))
const o = computed(() => props.opts)

const TERMS = 'https://about.endlessstudios.com/terms'
const LOGIN_LINK = 'https://…/login'
const providers = [
  { img: google, label: AFTER.options.google },
  { img: microsoft, label: AFTER.options.microsoft },
  { img: github, label: AFTER.options.github },
]

const dob = ref(o.value.teen ? SAMPLE.teenDob : SAMPLE.adultDob)
const form = reactive({
  email: SAMPLE.email,
  password: 'correct-horse-battery',
  confirm: 'correct-horse-battery',
  username: o.value.teen ? SAMPLE.base : SAMPLE.username,
  first: o.value.invalid ? 'Ana ★' : 'Ana',
  last: 'García',
  login: SAMPLE.email,
})
const code = ref<string[]>(o.value.invalid ? ['4', '8', '2', '9'] : [])
const accepted = ref(false)
const accessCode = ref(SAMPLE.code)
const modalOpen = ref(props.screen === 'home')

const toast = useToast()
onMounted(() => {
  if (props.screen !== 'homeSignedIn') return
  if (o.value.toast === 'joined')
    toast.add({ title: t(AFTER.codes.joined), color: 'success', icon: 'i-lucide-circle-check', duration: 600000 })
  if (o.value.toast === 'failed')
    toast.add({ title: t(AFTER.codes.failed), color: 'error', icon: 'i-lucide-circle-x', duration: 600000 })
})
</script>

<template>
  <!-- Emails -->
  <EmailFrame v-if="screen === 'verifyEmail'" :subject="t(AFTER.verifyEmail.subject)" :to="SAMPLE.email">
    <p>{{ t(AFTER.verifyEmail.hi) }}</p>
    <p v-for="l in AFTER.verifyEmail.lines" :key="l.en">{{ t(l) }}</p>
    <p class="font-heading text-3xl font-semibold tracking-widest text-highlighted">{{ SAMPLE.otp }}</p>
    <p>{{ t(AFTER.verifyEmail.expires) }}</p>
    <p class="font-semibold">{{ t(AFTER.verifyEmail.device) }}</p>
    <div><UButton :label="t(AFTER.verifyEmail.pageLink)" @click="go('next')" /></div>
    <p class="text-sm text-muted">{{ t(AFTER.verifyEmail.ignore) }}</p>
    <p>Endless Studios</p>
  </EmailFrame>

  <EmailFrame v-else-if="screen === 'welcomeEmail'" :subject="t(AFTER.welcomeEmail.subject)" :to="SAMPLE.email">
    <p>{{ t(AFTER.welcomeEmail.hi) }}</p>
    <p>{{ t(AFTER.welcomeEmail.ready) }} {{ t(o.provider ? AFTER.welcomeEmail.providerUsername : AFTER.welcomeEmail.username) }}</p>
    <p>{{ t(AFTER.welcomeEmail.workshop) }}</p>
    <p>
      {{ t(AFTER.welcomeEmail.next) }}<br />
      <ULink to="#" class="text-secondary" @click.prevent="go('login')">{{ LOGIN_LINK }}</ULink>
    </p>
    <p class="text-sm text-muted">{{ t(AFTER.welcomeEmail.ignore) }}</p>
    <p>Endless Studios</p>
  </EmailFrame>

  <EmailFrame v-else-if="screen === 'ownerEmail'" :subject="t(AFTER.existingEmail.subject)" :to="SAMPLE.email">
    <p>{{ t(AFTER.existingEmail.hi) }}</p>
    <p>{{ t(AFTER.existingEmail.tried) }}</p>
    <p>{{ t(AFTER.existingEmail.you) }}</p>
    <div><UButton :label="t(AFTER.existingEmail.button)" @click="go('next')" /></div>
    <p class="text-sm text-muted">{{ t(AFTER.existingEmail.notYou) }}</p>
    <p>Endless Studios</p>
  </EmailFrame>

  <!-- The app's log-in callback page -->
  <AppError
    v-else-if="screen === 'disabled'"
    :heading="t(AFTER.disabled.heading)"
    :message="t(AFTER.disabled.body)"
    :button="t(AFTER.error.button)"
    @act="go('next')"
  />
  <AppError v-else-if="screen === 'aborted'" :heading="t(AFTER.aborted.heading)" :message="t(AFTER.aborted.body)" :button="t(AFTER.logIn)" @act="go('next')" />

  <!-- The app's home page -->
  <template v-else-if="screen === 'home'">
    <HomeStandIn @open="modalOpen = true" />
    <UModal v-model:open="modalOpen" :title="t(AFTER.codes.modalTitle)" :description="t(AFTER.codes.modalBody)">
      <template #body>
        <UFormField :label="t(AFTER.codes.modalLabel)" name="code">
          <UInput v-model="accessCode" class="w-full" />
        </UFormField>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-3">
          <UButton color="neutral" variant="outline" :label="t(AFTER.codes.signUp)" @click="go('signup')" />
          <UButton :label="t(AFTER.logIn)" @click="go('login')" />
        </div>
      </template>
    </UModal>
  </template>
  <HomeStandIn v-else-if="screen === 'homeSignedIn'" />

  <!-- The account service -->
  <AccountFrame v-else>
    <AccountScreen v-if="screen === 'options'" :image="tree" :heading="t(AFTER.options.title)">
      <UAlert v-if="o.badCode" color="warning" variant="subtle" icon="i-lucide-ticket-x" :title="t(AFTER.age.badCode)" />
      <UButton block size="lg" icon="i-lucide-mail" :label="t(AFTER.options.email)" @click="go('next')" />
      <USeparator />
      <UButton
        v-for="p in providers"
        :key="p.img"
        block
        size="lg"
        color="neutral"
        variant="outline"
        :label="t(p.label)"
        @click="go('provider')"
      >
        <template #leading><img :src="p.img" alt="" class="size-5" /></template>
      </UButton>
      <template #footer><HaveAccount @go="go('login')" /></template>
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'dob'" :image="house" :heading="t(AFTER.age.heading)" :lines="[t(AFTER.age.desc)]">
      <UFormField
        :label="t(AFTER.age.dobLabel)"
        name="birthday"
        :help="o.invalid ? undefined : t(AFTER.age.dobHint)"
        :error="o.invalid ? t(AFTER.age.invalidDate) : undefined"
      >
        <UInput v-if="o.invalid" type="date" icon="i-lucide-calendar" class="w-full" />
        <UInput v-else v-model="dob" type="date" icon="i-lucide-calendar" class="w-full" />
      </UFormField>
      <UButton block size="lg" :label="t(AFTER.continue)" @click="go('next')" />
      <template v-if="o.variant !== 'login'" #footer><HaveAccount @go="go('login')" /></template>
    </AccountScreen>

    <AccountScreen
      v-else-if="screen === 'confirmAge'"
      :image="knitwitch"
      :heading="t(AFTER.confirmAge.heading)"
      :lines="[t(AFTER.confirmAge.description)]"
    >
      <UButton block size="lg" :label="t(AFTER.confirmAge.confirm)" @click="go('next')" />
      <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.changeDob)" @click="go('changeDob')" />
    </AccountScreen>

    <AccountScreen
      v-else-if="screen === 'safety'"
      :image="shield"
      :heading="t(AFTER.safety.heading)"
      :lines="[t(AFTER.safety.body1), t(AFTER.safety.example), t(AFTER.safety.body2)]"
    >
      <UButton block size="lg" :label="t(AFTER.continue)" @click="go('next')" />
      <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.changeDob)" @click="go('changeDob')" />
      <UButton class="self-center" color="neutral" variant="link" :label="t(AFTER.safety.learnMore)" trailing-icon="i-lucide-external-link" />
    </AccountScreen>

    <AccountScreen
      v-else-if="screen === 'tooYoung'"
      :image="cat"
      :heading="t(o.variant === 'login' ? AFTER.tooYoung.loginHeading : AFTER.tooYoung.signupHeading)"
      :lines="[t(AFTER.tooYoung.why), t(AFTER.tooYoung.still)]"
    >
      <UButton block size="lg" :label="t(AFTER.tooYoung.guest)" />
    </AccountScreen>

    <AccountScreen
      v-else-if="screen === 'terms'"
      :image="tower"
      :heading="t(AFTER.terms.heading)"
      :lines="[t(o.variant === 'login' ? AFTER.terms.loginSubtitle : AFTER.terms.signupSubtitle)]"
    >
      <UCheckbox v-model="accepted">
        <template #label>
          {{ AFTER.terms.checkbox[lang][0] }}<ULink :to="TERMS" target="_blank" class="text-secondary">{{ AFTER.terms.checkbox[lang][1] }}</ULink>{{ AFTER.terms.checkbox[lang][2] }}
        </template>
      </UCheckbox>
      <p class="text-sm text-muted">
        {{ AFTER.terms.privacy[lang][0] }}<ULink to="#" class="text-secondary">{{ AFTER.terms.privacy[lang][1] }}</ULink>{{ AFTER.terms.privacy[lang][2] }}
      </p>
      <div class="flex gap-3">
        <UButton v-if="o.variant !== 'login'" size="lg" color="neutral" variant="outline" :label="t(AFTER.back)" @click="go('back')" />
        <UButton size="lg" class="flex-1 justify-center" :label="t(AFTER.continue)" @click="go('next')" />
      </div>
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'email'" :image="key" :heading="t(AFTER.email.title)" :lines="[t(AFTER.email.subtitle)]">
      <UFormField :label="t(AFTER.email.email)" name="email">
        <UInput v-model="form.email" type="email" icon="i-lucide-mail" :placeholder="t(AFTER.email.emailPlaceholder)" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.email.password)" name="password">
        <UInput v-model="form.password" type="password" icon="i-lucide-lock" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.email.confirm)" name="confirm">
        <UInput v-model="form.confirm" type="password" icon="i-lucide-lock" class="w-full" />
      </UFormField>
      <div class="flex flex-col gap-1">
        <p class="text-sm font-medium text-default">{{ t(AFTER.email.reqHeading) }}</p>
        <p v-for="r in AFTER.email.reqs" :key="r.en" class="flex items-center gap-2 text-sm text-muted">
          <UIcon name="i-lucide-circle-check" class="size-3.5 text-success" />{{ t(r) }}
        </p>
      </div>
      <UButton block size="lg" :label="t(AFTER.continue)" @click="go('next')" />
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'profile'" :image="house" :heading="t(AFTER.profile.title)" :lines="[t(AFTER.profile.subtitle)]">
      <UFormField :label="t(AFTER.profile.username)" name="username" :help="t(o.teen ? AFTER.profile.teenHint : AFTER.profile.usernameHint)">
        <div class="flex gap-2">
          <UInput
            v-model="form.username"
            icon="i-lucide-user"
            :readonly="o.teen"
            :trailing-icon="o.teen ? 'i-lucide-lock' : undefined"
            class="flex-1"
          />
          <UButton color="neutral" variant="outline" icon="i-lucide-refresh-cw" :label="t(AFTER.profile.getAnother)" />
        </div>
      </UFormField>
      <UFormField :label="t(AFTER.profile.first)" name="first" :error="o.invalid ? t(AFTER.profile.invalidInput) : undefined">
        <UInput v-model="form.first" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.profile.last)" name="last">
        <UInput v-model="form.last" class="w-full" />
      </UFormField>
      <UButton block size="lg" :label="t(AFTER.continue)" @click="go('next')" />
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'verify'" :image="key" :heading="t(AFTER.verify.heading)" :lines="[t(AFTER.verify.sent), t(AFTER.verify.enter)]">
      <div class="flex flex-col items-center gap-2">
        <UPinInput v-model="code" :length="6" placeholder="○" otp type="number" size="xl" :highlight="o.invalid" :color="o.invalid ? 'error' : 'primary'" />
        <p v-if="o.invalid" class="text-sm text-error">{{ t(AFTER.verify.otpLength) }}</p>
      </div>
      <UButton block size="lg" :label="t(AFTER.continue)" @click="go('next')" />
      <UButton block size="lg" color="neutral" variant="ghost" :label="t(AFTER.verify.resend)" />
      <template #footer>
        <span class="flex flex-col gap-2">
          <span>
            {{ t(AFTER.verify.wrongEmail) }}
            <ULink to="#" class="font-medium text-secondary" @click.prevent="go('changeEmail')">{{ t(AFTER.verify.startAgain) }}</ULink>{{ t(AFTER.verify.startAgainEnd) }}
          </span>
          <HaveAccount @go="go('login')" />
        </span>
      </template>
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'phone'" :heading="t(AFTER.phone.heading)" :lines="[t(AFTER.phone.body)]">
      <UButton block size="lg" color="neutral" variant="outline" :label="t(AFTER.phone.startHere)" @click="go('next')" />
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'login'" :heading="t(AFTER.login.welcome)" :lines="[t(AFTER.login.subtitle)]">
      <UAlert v-if="o.alert === 'exists'" color="warning" variant="subtle" icon="i-lucide-user-check" :title="t(AFTER.login.emailAlreadyExists)" />
      <UFormField :label="t(AFTER.login.emailUsername)" name="login">
        <UInput v-model="form.login" icon="i-lucide-user" class="w-full" />
      </UFormField>
      <UFormField :label="t(AFTER.login.password)" name="password">
        <UInput v-model="form.password" type="password" icon="i-lucide-lock" class="w-full" />
      </UFormField>
      <ULink to="#" class="text-sm font-medium text-secondary" @click.prevent="go('forgot')">{{ t(AFTER.login.forgot) }}</ULink>
      <UButton block size="lg" :label="t(AFTER.logIn)" @click="go('next')" />
      <USeparator />
      <UButton
        v-for="p in providers"
        :key="p.img"
        block
        size="lg"
        color="neutral"
        variant="outline"
        :label="t(p.label)"
        @click="go('provider')"
      >
        <template #leading><img :src="p.img" alt="" class="size-5" /></template>
      </UButton>
      <template #footer>
        {{ t(AFTER.login.noAccount) }}
        <ULink to="#" class="font-medium text-secondary" @click.prevent="go('signup')">{{ t(AFTER.login.signUp) }}</ULink>
      </template>
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'reset'" :heading="t(AFTER.reset.title)" :lines="[t(AFTER.reset.subtitle)]">
      <UButton block size="lg" :label="t(AFTER.logIn)" @click="go('next')" />
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'error'" :heading="t(AFTER.error.heading)" :lines="[t(AFTER.error.body)]">
      <UButton block size="lg" :label="t(AFTER.error.button)" @click="go('next')" />
    </AccountScreen>

    <AccountScreen v-else-if="screen === 'blocked'" :image="house" :heading="t(AFTER.blocked.heading)" :lines="[t(AFTER.blocked.body)]">
      <UButton block size="lg" :label="t(AFTER.blocked.button)" @click="go('next')" />
    </AccountScreen>
  </AccountFrame>
</template>

