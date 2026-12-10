// Every string the prototype shows. BEFORE is prod today (8 December 2026): the account service's
// backend/src/account/locales/en.json, its templates and hardcoded strings, the two emails' .txt templates and the app's
// log-in callback page. AFTER is the fix, in English and Spanish: the doc's proposed copy where it has a row, and a
// draft where it doesn't (notes.ts lists which). The account stays "Endless Studios"; the product is "the Workshop".
export type Lang = 'en' | 'es'
export type L = { en: string; es: string }

export const pick = (s: L, lang: string): string => (lang === 'es' ? s.es : s.en)

export const SUPPORT = 'help@endlessstudios.com'

export const SAMPLE = {
  email: 'ana.garcia@example.org',
  base: 'BraveBadger',
  username: 'BraveBadger426',
  otp: '482913',
  code: 'TB7K42',
  mistyped: 'TB7K24',
  program: 'Threadbare',
  minutes: 10,
  adultDob: '1992-03-14',
  adultAge: 34,
  teenDob: '2011-06-20',
}

export const BEFORE = {
  langEn: 'English',
  langEs: 'Español',
  continue: 'Continue',
  back: 'Back',
  // auth/signup.hbs
  age: {
    heading: 'Before we begin…',
    intro: 'We need to verify your age.',
    desc: 'We verify your age to ensure you receive appropriate content and maintain a safe environment for all users.',
    dobLabel: 'What is your date of birth?',
  },
  // auth/signup/options.hbs
  options: {
    title: 'How you want to sign up?',
    email: 'Sign up using Email',
    google: 'Sign up using Google',
    microsoft: 'Sign up using Microsoft',
    github: 'Sign up using GitHub',
  },
  // auth/age-restricted.hbs
  tooYoung: {
    heading1: 'Awww…',
    heading2: 'You’re not old enough to join!',
    subtitle: 'Endless Studios is built for teens and adults.',
    subtitle2: 'You can still explore our games without an account.',
    guest: 'Explore as a Guest',
  },
  // auth/birthday.hbs, the log-in prompt for an account with no date of birth, with age_limit_error
  birthday: {
    heading: 'Enter your birthday',
    subtitle: 'We need your date of birth to continue. You must meet the minimum age requirement.',
    label: 'Birthday',
    tooYoung: 'You are too young to use this server',
  },
  // auth/verify.hbs
  verify: {
    heading: 'Verify your account',
    sent: 'We sent a 6-digit verification code to the email address provided.',
    enter: 'Enter it below to continue',
    resend: 'Resend Code',
    otpLength: 'OTP must be exactly 6 digits',
  },
  // auth/pwreset/success.hbs
  reset: {
    title: 'Password Reset Succeeded',
    subtitle: 'Your new password has been set.',
  },
  // error.hbs shows the error's message as its heading. For an expired or missing sign-up session that's the OIDC error
  // code.
  rawError: 'invalid_request',
  // auth/signup/profile.hbs and the hardcoded blocked message
  profile: {
    title: 'Tell us about yourself',
    subtitle: 'What should we call you?',
    usernamePlaceholder: 'Choose a username',
    generate: 'Generate',
    first: 'Your first name',
    last: 'Your last name',
    blocked: 'We could not verify your age right now. Please try again in a few minutes.',
  },
  // auth/signup/email.hbs
  email: {
    title: 'Set up your password',
    subtitle: 'Make sure to follow the security requirements!',
    emailPlaceholder: 'Enter your email address',
    passwordPlaceholder: 'Enter password',
    confirmPlaceholder: 'Confirm password',
    reqHeading: 'Your password must have…',
    reqs: ['At least 1 upper case character', 'At least 8 characters', 'At least 1 symbol', 'At least 1 number'],
  },
  // partials/terms_page.hbs and terms_acceptance.hbs
  terms: {
    heading: 'Accept the Terms of Use',
    subtitle: 'Please read and accept our terms to continue signing in.',
    checkbox: ['I have read and agree to the ', 'Terms of Use', '.'],
  },
  // The app's pages/auth/callback: UError with login_callback.failed, the raw error and login_callback.try_again
  callback: {
    failed: 'Error logging in',
    tryAgain: 'Try again',
    disabled: 'User disabled',
    aborted: 'End-User aborted interaction',
    badCode: `Invalid signup_code parameter "${SAMPLE.mistyped}": Invalid Signup Code`,
  },
  // The app's home page, signed out: the Access Code card (shared/AccessCode.vue)
  accessCode: {
    title: 'Access Code',
    description: 'If you are part of a program or a game, you can access it here.',
    button: 'I have a code',
  },
  // log-in (auth/login.hbs), where I have a code sends a signed-out visitor
  login: {
    welcome: 'Welcome back!',
    subtitle: 'Please log in to your account',
    emailUsername: 'Email/Username',
    emailUsernamePlaceholder: 'Enter your email or username',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    forgot: 'Forgot Password?',
    signIn: 'SIGN IN',
    noAccount: 'Don’t have an account yet?',
    signUp: 'Sign up',
  },
  // auth/signup/confirm-age.hbs (adults) and safety-notice.hbs (teens, straight after the date)
  confirmAge: {
    heading: 'Confirm your age',
    description: ['You entered your age as ', '. Make sure you entered the correct age to receive the best experience.'],
    question: 'Are you sure this is correct?',
    confirm: 'Confirm my age',
  },
  safety: {
    heading: 'To guarantee your safety…',
    body1: 'Some features are limited on your account to help keep you safe and follow youth protection laws in your country.',
    body2: 'You’ll have the option to unlock these features by asking a parent or trusted adult to approve access.',
    button: 'OK!',
    learnMore: 'Learn more',
  },
  invalidDate: 'Invalid date',
  invalidInput: 'Invalid input',
  // emails: verify-otp.txt and signup-welcome.txt, subjects from constants.en.ts
  verifyEmail: {
    subject: 'Endless Studios email verification code',
    hi: `Hi ${SAMPLE.username} 👋`,
    lines: [
      'You’re one quick step away from accessing your Endless account and everything inside the Endless Studios Platform.',
      'Open the verification page and enter the confirmation code below:',
    ],
    expires: `This code expires in ${SAMPLE.minutes} minutes.`,
    pageLabel: 'Verification page:',
    ignore: 'If you didn’t try to create an account, you can ignore this message or contact {{es_support_email}}.',
  },
  welcomeEmail: {
    subject: 'Welcome to Endless Studios',
    hi: `Hi ${SAMPLE.username} 👋`,
    lines: [
      'Your account for the Endless Studios Platform is ready.',
      'The platform is a space where people learn by creating real video games together. You don’t need prior experience — you can explore, experiment, and go at your own pace.',
      'To begin, sign in here:',
    ],
    ignore: 'If you didn’t create this account, you can ignore this email or contact {{es_support_email}}.',
  },
}

export const AFTER = {
  langEn: { en: 'English', es: 'English' },
  langEs: { en: 'Español', es: 'Español' },
  continue: { en: 'Continue', es: 'Continuar' },
  // Terms' Back goes to How to sign up (signupUrl/options), so it names that.
  back: { en: 'Sign up another way', es: 'Registrarse de otra forma' },
  logIn: { en: 'Log in', es: 'Iniciar sesión' },
  haveAccount: { en: 'Already have an account?', es: '¿Ya tienes una cuenta?' },
  haveAccountLink: { en: 'Log in', es: 'Inicia sesión' },
  age: {
    heading: { en: 'Enter your date of birth', es: 'Ingresa tu fecha de nacimiento' },
    desc: {
      en: 'We use it to show you the right features and keep Endless Studios safe for everyone.',
      es: 'La usamos para mostrarte las funciones adecuadas y mantener Endless Studios seguro para todas las personas.',
    },
    dobLabel: { en: 'Date of birth', es: 'Fecha de nacimiento' },
    dobHint: {
      en: 'You can’t change it later, so check it’s right.',
      es: 'No podrás cambiarla después, así que revisa que sea correcta.',
    },
    invalidDate: {
      en: 'Enter your full date of birth: day, month and year.',
      es: 'Ingresa tu fecha de nacimiento completa: día, mes y año.',
    },
    badCode: {
      en: `The access code ${SAMPLE.mistyped} didn’t work, so you’ll sign up without it. You can enter a code after you sign up.`,
      es: `El código de acceso ${SAMPLE.mistyped} no funcionó, así que te registrarás sin él. Puedes ingresar un código después de registrarte.`,
    },
  },
  confirmAge: {
    heading: { en: 'Confirm your age', es: 'Confirma tu edad' },
    description: {
      en: `Based on the date you entered, you’re ${SAMPLE.adultAge}. You can’t change your date of birth later.`,
      es: `Según la fecha que ingresaste, tienes ${SAMPLE.adultAge} años. No podrás cambiar tu fecha de nacimiento después.`,
    },
    confirm: { en: 'Confirm my age', es: 'Confirmar mi edad' },
  },
  changeDob: { en: 'Change date of birth', es: 'Cambiar fecha de nacimiento' },
  safety: {
    heading: { en: 'To help keep you safe', es: 'Para cuidar tu seguridad' },
    body1: {
      en: 'Some features are limited on your account to help keep you safe and follow youth protection laws in your country.',
      es: 'Algunas funciones de tu cuenta están limitadas para cuidar tu seguridad y cumplir las leyes de protección de menores de tu país.',
    },
    example: {
      en: 'For example, you can’t change your username, upload a profile picture or join a game’s Discord yet.',
      es: 'Por ejemplo, aún no puedes cambiar tu nombre de usuario, subir una foto de perfil ni unirte al Discord de un juego.',
    },
    body2: {
      en: 'You can unlock them later by asking a parent or other trusted adult for permission.',
      es: 'Puedes desbloquearlas más adelante pidiendo permiso a una persona adulta de confianza.',
    },
    learnMore: { en: 'Learn more', es: 'Más información' },
  },
  options: {
    title: { en: 'How do you want to sign up?', es: '¿Cómo quieres registrarte?' },
    email: { en: 'Continue with email', es: 'Continuar con correo electrónico' },
    google: { en: 'Continue with Google', es: 'Continuar con Google' },
    microsoft: { en: 'Continue with Microsoft', es: 'Continuar con Microsoft' },
    github: { en: 'Continue with GitHub', es: 'Continuar con GitHub' },
  },
  tooYoung: {
    signupHeading: { en: 'You can’t create an account yet', es: 'Aún no puedes crear una cuenta' },
    loginHeading: { en: 'You can’t use Endless Studios yet', es: 'Aún no puedes usar Endless Studios' },
    why: {
      en: 'Where you live, you need to be older to have an account.',
      es: 'Donde vives, hace falta ser mayor para tener una cuenta.',
    },
    still: {
      en: 'You can still explore our games without an account.',
      es: 'Aún puedes explorar nuestros juegos sin una cuenta.',
    },
    guest: { en: 'Explore as a guest', es: 'Explorar sin cuenta' },
  },
  verify: {
    heading: { en: 'Verify your email', es: 'Verifica tu correo' },
    sent: {
      en: `We sent a 6-digit verification code to ${SAMPLE.email}.`,
      es: `Enviamos un código de verificación de 6 dígitos a ${SAMPLE.email}.`,
    },
    enter: {
      en: `Enter it below. It expires in ${SAMPLE.minutes} minutes.`,
      es: `Ingrésalo abajo. Caduca en ${SAMPLE.minutes} minutos.`,
    },
    digit: { en: 'Verification code digit', es: 'Dígito del código de verificación' },
    resend: { en: 'Resend code', es: 'Reenviar código' },
    wrongEmail: { en: 'Wrong email?', es: '¿El correo no es correcto?' },
    startAgain: { en: 'Start again', es: 'Empieza de nuevo' },
    startAgainEnd: { en: '.', es: '.' },
    otpLength: { en: 'Enter the 6-digit code.', es: 'Ingresa el código de 6 dígitos.' },
  },
  reset: {
    title: { en: 'Your password has been reset', es: 'Restableciste tu contraseña' },
    subtitle: {
      en: 'You can log in with your new password now.',
      es: 'Ya puedes iniciar sesión con tu nueva contraseña.',
    },
  },
  error: {
    heading: { en: 'We couldn’t finish this step', es: 'No pudimos completar este paso' },
    body: {
      en: 'Go back to the log-in page and try again.',
      es: 'Vuelve a la página de inicio de sesión e inténtalo de nuevo.',
    },
    button: { en: 'Go to log-in', es: 'Ir a iniciar sesión' },
  },
  blocked: {
    heading: { en: 'We can’t finish your sign-up right now', es: 'Ahora no podemos completar tu registro' },
    body: {
      en: 'We couldn’t check your date of birth. Try again in a few minutes.',
      es: 'No pudimos comprobar tu fecha de nacimiento. Inténtalo de nuevo en unos minutos.',
    },
    button: { en: 'Try again', es: 'Intentar de nuevo' },
  },
  profile: {
    title: { en: 'Tell us about yourself', es: 'Cuéntanos sobre ti' },
    subtitle: { en: 'What should we call you?', es: '¿Cómo quieres que te llamemos?' },
    username: { en: 'Username', es: 'Nombre de usuario' },
    usernameHint: {
      en: 'Other people see your username. You can use it to log in.',
      es: 'Otras personas ven tu nombre de usuario. Puedes usarlo para iniciar sesión.',
    },
    teenHint: {
      en: 'To keep you safe, we choose your username. Select Get another to see a different one.',
      es: 'Para cuidar tu seguridad, elegimos tu nombre de usuario. Selecciona Ver otro para ver uno diferente.',
    },
    getAnother: { en: 'Get another', es: 'Ver otro' },
    first: { en: 'First name', es: 'Nombre' },
    last: { en: 'Last name', es: 'Apellido' },
    invalidInput: {
      en: 'Enter a first name with only letters, spaces, hyphens or apostrophes.',
      es: 'Ingresa un nombre solo con letras, espacios, guiones o apóstrofos.',
    },
  },
  email: {
    title: { en: 'Enter your email and create a password', es: 'Ingresa tu correo y crea una contraseña' },
    subtitle: {
      en: 'We’ll send a code to this email to check it’s yours.',
      es: 'Te enviaremos un código a este correo para comprobar que es tuyo.',
    },
    email: { en: 'Email', es: 'Correo electrónico' },
    emailPlaceholder: { en: 'name@example.com', es: 'nombre@ejemplo.com' },
    password: { en: 'Password', es: 'Contraseña' },
    confirm: { en: 'Confirm password', es: 'Confirmar contraseña' },
    reqHeading: { en: 'Your password must have:', es: 'Tu contraseña debe tener:' },
    reqs: [
      { en: 'At least 1 capital letter', es: 'Al menos 1 letra mayúscula' },
      { en: 'At least 8 characters', es: 'Al menos 8 caracteres' },
      { en: 'At least 1 symbol', es: 'Al menos 1 símbolo' },
      { en: 'At least 1 number', es: 'Al menos 1 número' },
    ],
  },
  terms: {
    heading: { en: 'Accept the Terms of Use', es: 'Acepta los Términos de uso' },
    signupSubtitle: {
      en: 'Read and accept the Terms of Use to create your account.',
      es: 'Lee y acepta los Términos de uso para crear tu cuenta.',
    },
    loginSubtitle: {
      en: 'Read and accept the Terms of Use to keep using Endless Studios.',
      es: 'Lee y acepta los Términos de uso para seguir usando Endless Studios.',
    },
    checkbox: {
      en: ['I have read and agree to the ', 'Terms of Use', '.'],
      es: ['He leído y acepto los ', 'Términos de uso', '.'],
    },
    privacy: {
      en: ['To learn how we use your information, read our ', 'Privacy Policy', '.'],
      es: ['Para saber cómo usamos tu información, lee nuestra ', 'Política de privacidad', '.'],
    },
  },
  disabled: {
    heading: { en: 'We couldn’t log you in', es: 'No pudimos iniciar tu sesión' },
    body: {
      en: `This account is turned off. To find out why, contact ${SUPPORT}.`,
      es: `Esta cuenta está desactivada. Para saber por qué, escribe a ${SUPPORT}.`,
    },
  },
  aborted: {
    heading: { en: 'You didn’t finish logging in', es: 'No terminaste de iniciar sesión' },
    body: {
      en: 'You can log in again whenever you’re ready.',
      es: 'Puedes volver a iniciar sesión cuando quieras.',
    },
  },
  accessCard: {
    title: { en: 'Access code', es: 'Código de acceso' },
    description: {
      en: 'Got a code from a facilitator or game leader? Enter it to join.',
      es: '¿Te dio un código una persona facilitadora o líder de juego? Ingrésalo para unirte.',
    },
    button: { en: 'Enter a code', es: 'Ingresar un código' },
  },
  codes: {
    modalTitle: { en: 'Enter your access code', es: 'Ingresa tu código de acceso' },
    modalLabel: { en: 'Code', es: 'Código' },
    modalBody: {
      en: 'To use it, log in or sign up. We’ll keep your code until you’re done.',
      es: 'Para usarlo, inicia sesión o regístrate. Guardaremos tu código hasta que termines.',
    },
    signUp: { en: 'Sign up', es: 'Registrarse' },
    joined: { en: `You joined ${SAMPLE.program}.`, es: `Te uniste a ${SAMPLE.program}.` },
    failed: {
      en: 'That access code didn’t work. Check it with the person who gave it to you.',
      es: 'Ese código de acceso no funcionó. Compruébalo con la persona que te lo dio.',
    },
  },
  phone: {
    heading: { en: 'Finish on the device where you started', es: 'Termina en el dispositivo donde empezaste' },
    body: {
      en: 'This link only works in the browser where you started signing up. Go back to that device and enter the code from the email there.',
      es: 'Este enlace solo funciona en el navegador donde empezaste a registrarte. Vuelve a ese dispositivo e ingresa ahí el código del correo.',
    },
    startHere: { en: 'Start again on this device', es: 'Empezar de nuevo en este dispositivo' },
  },
  verifyEmail: {
    subject: { en: 'Your Endless Studios verification code', es: 'Tu código de verificación de Endless Studios' },
    hi: { en: `Hi ${SAMPLE.username} 👋`, es: `Hola, ${SAMPLE.username} 👋` },
    lines: [
      { en: 'You’re one step away from your Endless Studios account.', es: 'Estás a un paso de tener tu cuenta de Endless Studios.' },
      { en: 'Enter this verification code on the verification page.', es: 'Ingresa este código de verificación en la página de verificación.' },
    ],
    expires: {
      en: `This code expires in ${SAMPLE.minutes} minutes.`,
      es: `Este código caduca en ${SAMPLE.minutes} minutos.`,
    },
    device: {
      en: 'Open the link on the device where you started signing up.',
      es: 'Abre el enlace en el dispositivo donde empezaste a registrarte.',
    },
    pageLink: { en: 'Go to the verification page', es: 'Ir a la página de verificación' },
    ignore: {
      en: `If you didn’t try to create an account, you can ignore this email or contact ${SUPPORT}.`,
      es: `Si no intentaste crear una cuenta, puedes ignorar este correo o escribir a ${SUPPORT}.`,
    },
  },
  welcomeEmail: {
    subject: { en: 'Welcome to Endless Studios', es: 'Te damos la bienvenida a Endless Studios' },
    hi: { en: `Hi ${SAMPLE.username} 👋`, es: `Hola, ${SAMPLE.username} 👋` },
    ready: { en: 'Your Endless Studios account is ready.', es: 'Tu cuenta de Endless Studios está lista.' },
    username: {
      en: `Your username is ${SAMPLE.username}. You can log in with it or with your email.`,
      es: `Tu nombre de usuario es ${SAMPLE.username}. Puedes iniciar sesión con él o con tu correo.`,
    },
    workshop: {
      en: 'In the Workshop, you learn by making real video games with other people. You don’t need any experience: explore, try things out and go at your own pace.',
      es: 'En el Workshop aprendes creando videojuegos reales con otras personas. No necesitas experiencia: explora, prueba cosas y avanza a tu ritmo.',
    },
    next: { en: 'Next time, log in here:', es: 'La próxima vez, inicia sesión aquí:' },
    ignore: {
      en: `If you didn’t create this account, you can ignore this email or contact ${SUPPORT}.`,
      es: `Si no creaste esta cuenta, puedes ignorar este correo o escribir a ${SUPPORT}.`,
    },
  },
}
