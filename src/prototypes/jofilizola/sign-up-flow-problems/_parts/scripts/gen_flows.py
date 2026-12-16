#!/usr/bin/env python3
"""Generates the Sign-up Flow Problems flows: _parts/flows.ts and one view per flow.
Run from the prototype folder. View files keep any @studio comments already in them."""
import json, os, re, sys

os.chdir(sys.argv[1])

# What changed from today, per screen (and variant). Shown in the lab button.
C = {
 'options': [
  'Moved first: today it comes after the date of birth.',
  'Heading fixed: “How you want to sign up?” is now “How do you want to sign up?”.',
  'Buttons say Continue with email, Google, Microsoft or GitHub (today “Sign up using …”), the same as on log-in.',
  'New: Already have an account? Log in. Today no sign-up page links to log-in.',
 ],
 'optionsBadCode': [
  'Today a mistyped code in a sign-up link stops sign-up: the app’s error page shows “Error logging in” and “Invalid signup_code parameter "TB7K24": Invalid Signup Code”.',
  'Now sign-up starts anyway, and this warning says we can’t find the access code and that you can enter one later.',
 ],
 'dob': [
  'Now the second step, after How to sign up.',
  'Heading “Enter your date of birth” replaces “Before we begin…” and “First, tell us your date of birth.”',
  'Why we ask: “We use it to show you the right features…” (today “We verify your age to ensure you receive appropriate content…”).',
  'Label “Date of birth” (today “What is your date of birth?”).',
  'New line under the date: “You can’t change it later, so check it’s right.”',
  'New: Already have an account? Log in.',
 ],
 'dobLogin': [
  'Today log-in asks “Enter your birthday”, with the label Birthday, for an account that has no date of birth yet.',
  'Now it uses the same heading, label and line as sign-up.',
 ],
 'dobInvalid': [
  'Today: “Invalid date” in a red box above the form.',
  'Now the error sits under the field and says what to enter: day, month and year.',
 ],
 'confirmAge': [
  'States the real consequence: “Based on the date you entered, you’re 34. You can’t change your date of birth later.” (today “Make sure you entered the correct age to receive the best experience.”)',
  '“Are you sure this is correct?” is gone.',
  'Change date of birth replaces Back.',
 ],
 'safety': [
  'Heading “To help keep you safe” (today “To guarantee your safety…”: we can’t guarantee it).',
  'New example line: what is limited (username, profile picture, a game’s Discord).',
  'One term for what the adult gives: permission (today “approve access”).',
  'Continue replaces “OK!”.',
  'New: Change date of birth. Today teens can’t fix a mistake.',
 ],
 'tooYoung': [
  'Today: “Awww…” and “You’re not old enough to join!”, then “Endless Studios is built for teens and adults”, which isn’t true where the minimum age is 14 to 16.',
  'Now: “You can’t create an account yet” and why: where you live, you need to be older.',
 ],
 'tooYoungLogin': [
  'Today log-in shows “You are too young to use this server” in red on the date page.',
  'Now the same page as sign-up, with its own heading: “You can’t use Endless Studios yet”.',
 ],
 'terms': [
  'Sign-up has its own line: “Read and accept the Terms of Use to create your account.” Today it says “to continue signing in”.',
  'New privacy policy line.',
  'Sign up another way replaces Back. It goes to How to sign up, and it’s the way out for someone who doesn’t accept.',
 ],
 'termsLogin': [
  'Log-in has its own line: “Read and accept the Terms of Use to keep using Endless Studios.”',
  'New privacy policy line. No Back button, as today.',
 ],
 'email': [
  'Heading “Enter your email and create a password” (today “Set up your password”).',
  'Says a 6-digit code will be sent to this email.',
  'Labels above every field. Today the fields only have placeholders.',
  'The email field’s placeholder is an example address; the password fields have none.',
  '“Your password must have:” (today it ends in “…”).',
 ],
 'profile': [
  'Shows the final username, BraveBadger426. Today it shows BraveBadger, and the number is added after you continue.',
  'Get another replaces Generate.',
  'Labels on the name fields, which today only have placeholders.',
 ],
 'profileTeen': [
  'Shows the final username. Today the number is added after you continue.',
  'Says why teens can’t change it yet, with a lock. Today the field is just read-only.',
 ],
 'profileInvalid': [
  'Today: “Invalid input” in a red box above the form.',
  'Now the error sits under First name and says what to enter.',
 ],
 'verifyEmail': [
  'Says to open the link on the device where you started. Today nothing says so, and on a phone the link fails.',
  'Subject “Your Endless Studios verification code” (today “Endless Studios email verification code”). Greeting “Hi BraveBadger426,” (today with 👋).',
  'The doc’s two sentences, word for word, around the code and the button.',
 ],
 'verify': [
  'Heading “Verify your email” (today “Verify your account”).',
  'Names the address: “We sent a 6-digit code to ana.garcia@example.org.”',
  'New: “Wrong email? Change it.” goes back to the email step with the address filled in.',
  'New: Already have an account? Log in. Today the page has no way out.',
  'Resend code in sentence case (today “Resend Code”).',
 ],
 'verifyExisting': [
  'The same page as a new sign-up, so it can’t be used to find out who has an account.',
  'Today the person also lands here, but no code and no email ever arrive.',
 ],
 'verifyInvalid': [
  'Today: “OTP must be exactly 6 digits”.',
  'Now: “Enter the 6-digit code.”',
 ],
 'welcomeEmail': [
  'Says log in, not sign in: the person is already in when it arrives.',
  'Names the final username.',
  'Says the Workshop instead of “the platform”.',
  'Greeting “Hi BraveBadger426,” (today “Hi BraveBadger426 👋”), as in the doc’s email pattern.',
 ],
 'welcomeEmailProvider': [
  'New: today only email sign-ups get the welcome email. The doc sends it to every sign-up.',
  'Instead of “You can log in with it or with your email”: “You log in with your Google account.”',
  'Greeting “Hi BraveBadger426,”, as in the doc’s email pattern.',
 ],
 'ownerEmail': [
  'New. Today the owner of the address gets nothing, and the person signing up waits for a code that never comes.',
  'Copy from Joana’s review, word for word, in English and Spanish.',
 ],
 'login': [
  'Subtitle “Log in to your Endless Studios account.” (today “Please log in to your account”).',
  'Email or username (today “Email/Username”). Log in (today “SIGN IN”). Continue with Google (today “Sign in with Google”).',
 ],
 'loginExists': [
  'The only place the account’s existence is said: after a Google, Microsoft or GitHub sign-up, because the provider proved who the person is.',
  'Today: “An account with this email address already exists. Please sign in with your password or another linked provider.” Now the doc’s line, without “linked provider”.',
 ],
 'reset': [
  'Heading “Your password has been reset” (today “Password Reset Succeeded”).',
  'New Log in button. Today the page is a dead end.',
 ],
 'error': [
  'Today the heading is the raw error, like “invalid_request”, with no way back.',
  'Now a plain heading, what to do, and Go to log-in.',
 ],
 'blocked': [
  'Today the profile step hides its form and shows a hardcoded English message, with nothing to press.',
  'Now a heading, the reason and Try again.',
 ],
 'disabled': [
  'Today: “Error logging in” and “User disabled”.',
  'Now what happened and who to contact: help@endlessstudios.com.',
 ],
 'aborted': [
  'Today: “Error logging in” and “End-User aborted interaction”.',
  'Now it isn’t an error, just a way back in.',
 ],
 'phone': [
  'Today the link opens the account service’s error page, with the raw error as the heading.',
  'Now it says to finish on the first device, or start again here.',
 ],
 'home': [
  'The Access code card has the doc’s copy: “Got a code from a facilitator or game leader? Enter it to join.” and Enter a code (today “I have a code”).',
  'Enter a code asks for the code first. Today, signed out, it goes straight to log-in and drops the code.',
 ],
 'loginWithCode': [
  'Same log-in page. The code typed before is kept until the person is in.',
 ],
 'joined': [
  'Today a code link says nothing, whether it worked or not.',
  'Now a toast names what you joined.',
 ],
 'failed': [
  'Today a code that didn’t work only shows up in the browser’s console.',
  'Now a toast says so and what to do.',
 ],
}

SO = {'shell': True, 'user': None}
SI = {'shell': True, 'sample': 'BELL'}

def s(key, title, screen, changed, opts=None, on=None, system=None):
    return dict(key=key, title=title, screen=screen, opts=opts or {}, changed=C[changed], on=on or {}, system=system)

FLOWS = [
 dict(key='emailAdult', view='Sign up with email', title='Sign up with email',
  summary='An adult signs up with an email and a password, from How to sign up to the welcome email.',
  steps=[
   s('options', 'How to sign up', 'options', 'options', on={'provider': 'flow:providerSignup'}),
   s('dob', 'Date of birth', 'dob', 'dob'),
   s('confirmAge', 'Confirm your age', 'confirmAge', 'confirmAge', on={'changeDob': 'dob'}),
   s('terms', 'Terms of Use', 'terms', 'terms', on={'back': 'options'}),
   s('email', 'Email and password', 'email', 'email'),
   s('profile', 'Username and name', 'profile', 'profile'),
   s('verifyEmail', 'The verification email', 'verifyEmail', 'verifyEmail'),
   s('verify', 'Verify your email', 'verify', 'verify', on={'changeEmail': 'email'}),
   s('welcome', 'Welcome email', 'welcomeEmail', 'welcomeEmail'),
  ],
  open=['Order: How to sign up first, then the date of birth. The account service must still check the age before it creates an account.']),
 dict(key='emailTeen', view='Sign up with email, teen', title='Sign up with email, teen',
  summary='A teen signs up with an email. After the date of birth they see the safety notice, and their username is read-only.',
  steps=[
   s('options', 'How to sign up', 'options', 'options'),
   s('dob', 'Date of birth', 'dob', 'dob', opts={'teen': True}),
   s('safety', 'To help keep you safe', 'safety', 'safety', on={'changeDob': 'dob'}),
   s('terms', 'Terms of Use', 'terms', 'terms', on={'back': 'options'}),
   s('email', 'Email and password', 'email', 'email'),
   s('profile', 'Username and name', 'profile', 'profileTeen', opts={'teen': True}),
   s('verifyEmail', 'The verification email', 'verifyEmail', 'verifyEmail'),
   s('verify', 'Verify your email', 'verify', 'verify', on={'changeEmail': 'email'}),
   s('welcome', 'Welcome email', 'welcomeEmail', 'welcomeEmail'),
  ],
  open=['Change date of birth: does it go back to the date page with the date filled in? Until the account exists, nothing is saved.',
        'Legal: minors accept the Terms of Use alone, with no trusted adult. This needs a legal check and isn’t fixed here.',
        'Learn more on the safety notice: where it goes isn’t shown here.']),
 dict(key='providerSignup', view='Sign up with Google, Microsoft or GitHub', title='Sign up with Google, Microsoft or GitHub',
  summary='Someone signs up with Google, Microsoft or GitHub. The provider’s own page, between the Terms and the profile, isn’t shown.',
  steps=[
   s('options', 'How to sign up', 'options', 'options', on={'next': 'dob', 'provider': 'dob'}),
   s('dob', 'Date of birth', 'dob', 'dob'),
   s('confirmAge', 'Confirm your age', 'confirmAge', 'confirmAge', on={'changeDob': 'dob'}),
   s('terms', 'Terms of Use', 'terms', 'terms', on={'back': 'options'}),
   s('profile', 'Username and name', 'profile', 'profile'),
   s('welcome', 'Welcome email', 'welcomeEmail', 'welcomeEmailProvider', opts={'provider': True}),
  ],
  open=['With the new order, people pick a provider before the age check. The account service must still check the age before it creates the account, and keep the provider’s answer while it asks.']),
 dict(key='existingEmail', view='Email that already has an account', title='Email that already has an account',
  summary='Someone signs up with an email that already has an account. They see what a new sign-up sees; the owner of the address gets an email instead of a code.',
  steps=[
   s('options', 'How to sign up', 'options', 'options'),
   s('dob', 'Date of birth', 'dob', 'dob'),
   s('confirmAge', 'Confirm your age', 'confirmAge', 'confirmAge', on={'changeDob': 'dob'}),
   s('terms', 'Terms of Use', 'terms', 'terms', on={'back': 'options'}),
   s('email', 'Email and password', 'email', 'email'),
   s('profile', 'Username and name', 'profile', 'profile'),
   s('verify', 'Verify your email', 'verify', 'verifyExisting', on={'changeEmail': 'email', 'next': 'ownerEmail', 'login': 'login'}),
   s('ownerEmail', 'Email to the owner', 'ownerEmail', 'ownerEmail'),
   s('login', 'Log in', 'login', 'login'),
  ],
  open=['The verify page still says “Enter it below. It expires in 10 minutes.” when no code was sent. That’s on purpose, so the page can’t tell anyone the account exists.']),
 dict(key='providerExisting', view='Google, Microsoft or GitHub, email has an account', title='Google, Microsoft or GitHub, email has an account',
  summary='Someone signs up with Google, Microsoft or GitHub, and that email already has an account. Log-in says so.',
  steps=[
   s('options', 'How to sign up', 'options', 'options', on={'next': 'dob', 'provider': 'dob'}),
   s('dob', 'Date of birth', 'dob', 'dob'),
   s('confirmAge', 'Confirm your age', 'confirmAge', 'confirmAge', on={'changeDob': 'dob'}),
   s('terms', 'Terms of Use', 'terms', 'terms', on={'back': 'options'}),
   s('login', 'Log in, account exists', 'login', 'loginExists', opts={'alert': 'exists'}),
  ],
  open=['Should the owner also get the “You already have an account” email here?']),
 dict(key='tooYoung', view='Too young to sign up', title='Too young to sign up',
  summary='Someone under the age limit where they live tries to sign up.',
  steps=[
   s('options', 'How to sign up', 'options', 'options'),
   s('dob', 'Date of birth', 'dob', 'dob', opts={'teen': True}),
   s('tooYoung', 'You can’t create an account yet', 'tooYoung', 'tooYoung'),
  ],
  open=['The page doesn’t name the age, because it differs by country. Is that enough?']),
 dict(key='login', view='Log in after the Terms change', title='Log in after the Terms change',
  summary='Someone with an account logs in after the Terms of Use changed.',
  steps=[
   s('login', 'Log in', 'login', 'login', on={'forgot': 'flow:reset', 'signup': 'flow:emailAdult'}),
   s('terms', 'Accept the new Terms of Use', 'terms', 'termsLogin', opts={'variant': 'login'}),
  ],
  open=['The privacy policy’s address isn’t known here; the link goes nowhere.']),
 dict(key='loginTooYoung', view='Too young at log-in', title='Too young at log-in',
  summary='Someone logs in to an account with no date of birth yet, and the date they enter is under the limit.',
  steps=[
   s('login', 'Log in', 'login', 'login'),
   s('dob', 'Date of birth', 'dob', 'dobLogin', opts={'variant': 'login', 'teen': True}),
   s('tooYoung', 'You can’t use Endless Studios yet', 'tooYoung', 'tooYoungLogin', opts={'variant': 'login'}),
  ]),
 dict(key='reset', view='Reset your password', title='Reset your password',
  summary='Someone resets their password. The reset email and form aren’t shown; only the page at the end changed.',
  steps=[
   s('login', 'Log in', 'login', 'login', on={'forgot': 'reset', 'next': 'reset'}),
   s('reset', 'Password reset', 'reset', 'reset', on={'next': 'login'}),
  ]),
 dict(key='cantLogIn', view='Can’t log in', title='Can’t log in',
  summary='Two ways log-in ends on the app’s callback page: a turned-off account, and a log-in the person cancelled.',
  steps=[
   s('disabled', 'Account turned off', 'disabled', 'disabled', on={'next': 'end'}),
   s('aborted', 'Log-in cancelled', 'aborted', 'aborted', on={'next': 'flow:login'}),
  ],
  open=['Cancelled log-in: should the app skip this page and go back to where the person was?']),
 dict(key='otherDevice', view='Verification link on another device', title='Verification link on another device',
  summary='Someone signs up on a computer and opens the verification email on their phone.',
  steps=[
   s('verifyEmail', 'The verification email', 'verifyEmail', 'verifyEmail'),
   s('phone', 'The link, on the phone', 'phone', 'phone', on={'next': 'flow:emailAdult'}),
  ],
  open=['Could the link work on any device, by verifying from the link itself and telling the first browser? That would remove the problem instead of explaining it.']),
 dict(key='codeSignedOut', view='Access code, signed out', title='Access code, signed out',
  summary='Someone who isn’t logged in has an access code. They enter it, log in, and join.',
  steps=[
   s('home', 'Enter a code', 'home', 'home', system=SO, on={'login': 'login', 'signup': 'flow:emailAdult'}),
   s('login', 'Log in', 'login', 'loginWithCode', on={'next': 'joined', 'provider': 'joined'}),
   s('joined', 'Joined', 'homeSignedIn', 'joined', opts={'toast': 'joined'}, system=SI),
  ],
  open=['The app already keeps a pending code (pending-signup-code) across log-in. This can store the typed code there.',
        'The access code’s name is still open in the doc: access code the first time on a screen, then code.']),
 dict(key='badCodeLink', view='Sign-up link with a mistyped code', title='Sign-up link with a mistyped code',
  summary='Someone opens a sign-up link whose access code is mistyped (TB7K24 instead of TB7K42).',
  steps=[
   s('options', 'How to sign up, with a warning', 'options', 'optionsBadCode', opts={'badCode': True}, on={'next': 'dob', 'provider': 'dob'}),
   s('dob', 'Date of birth', 'dob', 'dob'),
  ]),
 dict(key='codeSignedIn', view='Code link, signed in', title='Code link, signed in',
  summary='Someone already logged in opens a link with an access code.',
  steps=[
   s('joined', 'The code worked', 'homeSignedIn', 'joined', opts={'toast': 'joined'}, system=SI),
   s('failed', 'The code didn’t work', 'homeSignedIn', 'failed', opts={'toast': 'failed'}, system=SI),
  ],
  open=['Which name the toast gives depends on the code: a cohort, a program or a game.']),
 dict(key='errors', view='When something goes wrong', title='When something goes wrong',
  summary='The errors someone can meet on the way, each on the page where it shows.',
  steps=[
   s('dob', 'A date that isn’t complete', 'dob', 'dobInvalid', opts={'invalid': True}),
   s('profile', 'A name with a symbol', 'profile', 'profileInvalid', opts={'invalid': True}),
   s('verify', 'A code that’s too short', 'verify', 'verifyInvalid', opts={'invalid': True}),
   s('blocked', 'The age check can’t run', 'blocked', 'blocked'),
   s('error', 'The session expired', 'error', 'error', on={'next': 'flow:login'}),
  ],
  open=['The error page can’t tell what went wrong. Should it name the common case (the session expired) or stay general?',
        'Blocked step: the check that fails is the location lookup for the age limit. “We couldn’t check your date of birth” is close enough for a person, but confirm.']),
]

def title(i, st): return f'{i + 1} · {st["title"]}'

# flows.ts
lines = ["// Generated by _parts/scripts/gen_flows.py, with each flow's view. Edit the script and run it from the prototype folder, then gen_ids.py.",
         "import type { ScreenName, ScreenOpts } from './Screen.vue'", "",
         "export type Step = { key: string; title: string; state: string; screen: ScreenName; opts: ScreenOpts; changed: string[]; on: Record<string, string> }",
         "export type FlowDef = { key: string; view: string; title: string; summary: string; open: string[]; steps: Step[] }", "",
         "export const PROTOTYPE = 'tdhck9tr4v3z7gvr'",
         "export const DOC = 'https://claude.ai/artifact/NkQtxRB4y7qY7JW1YA4gDY'", "",
         "export const FLOWS: FlowDef[] = ["]
for f in FLOWS:
    steps = [dict(key=st['key'], title=st['title'], state=title(i, st), screen=st['screen'], opts=st['opts'], changed=st['changed'], on=st['on']) for i, st in enumerate(f['steps'])]
    d = dict(key=f['key'], view=f['view'], title=f['title'], summary=f['summary'], open=f.get('open', []), steps=steps)
    lines.append('  ' + json.dumps(d, ensure_ascii=False, indent=2).replace('\n', '\n  ') + ',')
lines += ["]", "", "export const flowByKey = (key: string) => {", "  const f = FLOWS.find((x) => x.key === key)",
          "  if (!f) throw new Error(`No flow ${key}`)", "  return f", "}", ""]
open('_parts/flows.ts', 'w').write('\n'.join(lines))

# One view per flow
BELL = "const BELL = { queries: { NOTIFICATIONS_COUNT: { getUnreadNotificationsCount: { unread_notifications_count: 0 } } } }"
for f in FLOWS:
    path = f['view'] + '.vue'
    head = ''
    if os.path.exists(path):
        head = ''.join(l for l in open(path) if l.startswith('<!-- @studio'))
        head = ''.join(l for l in head.splitlines(True) if 'studio-id' in l)
    uses_bell = any(st['system'] == SI for st in f['steps'])
    states = []
    for i, st in enumerate(f['steps']):
        sysd = st['system']
        if sysd is None: sys_s = ''
        elif sysd == SO: sys_s = ", system: { shell: true, user: null }"
        else: sys_s = ", system: { shell: true, sample: BELL }"
        states.append(f"  {{ title: {json.dumps(title(i, st), ensure_ascii=False)}, props: {{ step: '{st['key']}' }}{sys_s} }},")
    body = f"""{head}<script setup lang="ts">
import Flow from './_parts/Flow.vue'

// {f['summary']}
defineProps<{{ step?: string }}>()
</script>

<script lang="ts">
{BELL + chr(10) + chr(10) if uses_bell else ''}export const states = [
{chr(10).join(states)}
]
</script>

<template>
  <Flow flow="{f['key']}" :step="step" />
</template>
"""
    open(path, 'w').write(body)

print('\n'.join(f['view'] for f in FLOWS))
