import { ref, type Ref } from 'vue'

// The text of `Saved page.md`, the document where the prototype keeps the page the Site builder opens with. It is
// part of the build, so the published site opens with the same page.
const files = import.meta.glob('../Saved page.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

// One ref for as long as the page is open. When the document changes on disk, the dev server runs this module again
// instead of reloading the page, and the new text lands in the same ref.
export const savedText: Ref<string> = import.meta.hot?.data.savedText ?? ref('')
savedText.value = Object.values(files)[0] ?? ''

if (import.meta.hot) {
  import.meta.hot.data.savedText = savedText
  import.meta.hot.accept()
}
