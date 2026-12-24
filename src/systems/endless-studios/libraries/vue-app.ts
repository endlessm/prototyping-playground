// The single entry point to the Endless Studios Vue runtime. The preview document and the system's tests create
// every app here, so they share one set of plugins and stand-ins.
import { createApp, createSSRApp, defineAsyncComponent, h, Suspense, type App, type Component } from 'vue';
import ui from '@nuxt/ui/vue-plugin';
import UApp from '@nuxt/ui/components/App.vue';
import { addCollection } from '@iconify/vue';
import lucide from '@iconify-json/lucide/icons.json';
import { createAuth, sampleUsers, type SampleUser, type SampleUserName, type UserOption } from '../runtime/auth';
import { createGraphQL, type QuerySamples } from '../runtime/graphql';
import { createI18n, defaultLocale } from '../runtime/i18n';
import { mixin } from '../runtime/mixin';
import { NuxtLink } from '../runtime/navigation';
import { createDayjs, NUXT_APP_KEY, type NuxtAppStandIn } from '../runtime/nuxt-app';
import { createSampleStore, type StoreSample } from '../runtime/store';

addCollection(lucide);

// Loaded only by screens that ask for it: the copied sidebar, top bar and footer, with their styles, stay out of the rest.
const AppShell = defineAsyncComponent(() => import('../runtime/AppShell.vue'));

// The app registers the date picker globally (`plugins/vue-datetime.js`). Loaded on first use, with its stylesheet,
// so screens without a date field don't carry it.
const VueDatePicker = defineAsyncComponent(async () => {
  const [picker] = await Promise.all([
    import('@vuepic/vue-datepicker'),
    import('@vuepic/vue-datepicker/dist/main.css'),
  ]);
  return picker.default;
});

export { sampleUsers };
export type { SampleUser, SampleUserName, UserOption, QuerySamples, StoreSample };

/** Sample data for the stand-ins. Every part is optional. */
export type StudiosSample = StoreSample & {
  /** GraphQL responses by operation name: the query's `data`, or a function of its variables. */
  queries?: QuerySamples;
};

/**
 * What a screen sees of the app around it: a view's `export const system`, which a state's `system` overrides
 * option by option. Defaults: English, the sample learner, no sample data.
 */
export type StudiosOptions = {
  /** A locale code from the app's locale files: `en` (default) or `es`. */
  locale?: string;
  /** `learner` (default), `mentor`, `admin`, a user object, or `null` for signed out. */
  user?: UserOption;
  sample?: StudiosSample;
  /** Wrap the screen in the app's sidebar, top bar and footer (`runtime/AppShell.vue`). Off by default. */
  shell?: boolean;
  /** Experimental top navigation. Set by the Playground preview, not a view. */
  previewTopNavigation?: boolean;
};

export type StudiosAppOptions = {
  component: Component;
  /** The component's props. Pass a reactive object to update them without recreating the app. */
  props?: Record<string, unknown>;
  system?: StudiosOptions;
  /** Create an app for Vue's server renderer, as the tests do. */
  ssr?: boolean;
};

export type StudiosApp = App & { runtime: NuxtAppStandIn };

export function createStudiosApp({ component, props, system = {}, ssr = false }: StudiosAppOptions): StudiosApp {
  const { locale = defaultLocale, user, sample = {}, shell = false } = system;
  const i18n = createI18n(locale);
  const auth = createAuth(user);
  const store = createSampleStore(sample);
  const graphql = createGraphQL(sample.queries);
  const runtime: NuxtAppStandIn = {
    $auth: auth,
    $i18n: i18n,
    $store: store,
    $graphqlRequest: graphql.request,
    $dayjs: createDayjs(() => i18n.locale.value),
    $config: { public: {} },
    graphql,
  };

  // Suspense lets copied components that `await` in setup (such as useGraphQLQuery) render.
  const screen = () => h(component, { ...props });
  const content = shell ? () => h(AppShell, { topMenu: system.previewTopNavigation }, { default: screen }) : screen;
  const root = { render: () => h(UApp, null, () => h(Suspense, null, { default: content })) };
  const app = (ssr ? createSSRApp(root) : createApp(root)) as StudiosApp;
  app.use(ui);
  app.use(store);
  app.component('NuxtLink', NuxtLink);
  app.component('VueDatePicker', VueDatePicker);
  app.provide(NUXT_APP_KEY, runtime);
  Object.assign(app.config.globalProperties, {
    $t: i18n.t,
    $te: i18n.te,
    $tm: i18n.tm,
    $i18n: i18n,
    $auth: auth,
    $graphqlRequest: graphql.request,
    $dayjs: runtime.$dayjs,
    ...mixin,
  });
  app.runtime = runtime;
  return app;
}
