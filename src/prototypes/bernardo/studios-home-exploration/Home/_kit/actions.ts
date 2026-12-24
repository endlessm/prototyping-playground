// What an action is. The two account actions are here so every section words them the same way.
export interface KitActionSpec {
  label: string
  kind?: 'primary' | 'secondary' | 'link'
  icon?: string
  trailingIcon?: string
  // A real place, opened in a new tab. Leave it out for account actions, which go nowhere yet.
  href?: string
}

export const createAccount: KitActionSpec = {
  label: 'Create free account',
  kind: 'primary',
}

export const logIn: KitActionSpec = { label: 'Log in', kind: 'link' }
