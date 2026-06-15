import { login, logout, register } from './authStore.js'
import { clearNotes, loadNotes } from './notesStore.js'
import { bindNoteItemListeners, unbindNoteItemListeners } from './noteActions.js'
import { renderAllNotes } from './renderNotes.js'

const loginBtn = document.querySelector('.header__login-btn')
const authModal = document.querySelector('#auth-modal')
const closeElements = document.querySelectorAll('[data-auth-close]')
const authForm = document.querySelector('#auth-form')
const authEmail = document.querySelector('#auth-email')
const authPassword = document.querySelector('#auth-password')
const authError = document.querySelector('#auth-error')
const authSubmitBtn = document.querySelector('#auth-submit')
const authToggleBtn = document.querySelector('#auth-toggle-mode')
const authLogoutBtn = document.querySelector('#auth-logout')
const githubBtn = document.querySelector('.auth-modal__btn--github')
const googleBtn = document.querySelector('.auth-modal__btn--google')

let authMode = 'login'

function openAuthModal() {
  if (!authModal) return

  authModal.classList.add('auth-modal--active')
  authModal.setAttribute('aria-hidden', 'false')
  document.body.style.overflow = 'hidden'
  clearAuthError()
}

function closeAuthModal() {
  if (!authModal) return

  authModal.classList.remove('auth-modal--active')
  authModal.setAttribute('aria-hidden', 'true')
  document.body.style.overflow = ''
}

function clearAuthError() {
  if (authError) {
    authError.textContent = ''
  }
}

function setAuthError(message) {
  if (authError) {
    authError.textContent = message
  }
}

function updateAuthModeUI() {
  const isLogin = authMode === 'login'

  if (authSubmitBtn) {
    authSubmitBtn.textContent = isLogin ? 'Войти' : 'Зарегистрироваться'
  }

  if (authToggleBtn) {
    authToggleBtn.textContent = isLogin
      ? 'Нет аккаунта? Зарегистрироваться'
      : 'Уже есть аккаунт? Войти'
  }

  if (document.querySelector('#auth-modal-title')) {
    document.querySelector('#auth-modal-title').textContent = isLogin
      ? 'Вход в аккаунт'
      : 'Регистрация'
  }
}

export function updateLoginButton(user) {
  if (!loginBtn) return

  loginBtn.textContent = user ? 'Профиль' : 'Войти'
}

async function refreshNotesAfterAuth() {
  await loadNotes()
  renderAllNotes()
  bindNoteItemListeners()
}

async function handleAuthSubmit(event) {
  event.preventDefault()
  clearAuthError()

  const email = authEmail?.value || ''
  const password = authPassword?.value || ''

  try {
    const user = authMode === 'login'
      ? await login(email, password)
      : await register(email, password)

    updateLoginButton(user)
    closeAuthModal()
    await refreshNotesAfterAuth()
  } catch (error) {
    setAuthError(error.message)
  }
}

async function handleLogout() {
  logout()
  clearNotes()
  unbindNoteItemListeners()
  renderAllNotes()
  updateLoginButton(null)
  closeAuthModal()
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape') {
    closeAuthModal()
  }
}

function handleOAuthInfo() {
  setAuthError('OAuth будет подключён позже. Используйте email и пароль.')
}

export function initAuthModal() {
  if (!loginBtn || !authModal) return

  updateAuthModeUI()

  loginBtn.addEventListener('click', openAuthModal)

  closeElements.forEach((element) => {
    element.addEventListener('click', closeAuthModal)
  })

  authForm?.addEventListener('submit', handleAuthSubmit)

  authToggleBtn?.addEventListener('click', () => {
    authMode = authMode === 'login' ? 'register' : 'login'
    updateAuthModeUI()
    clearAuthError()
  })

  authLogoutBtn?.addEventListener('click', handleLogout)
  githubBtn?.addEventListener('click', handleOAuthInfo)
  googleBtn?.addEventListener('click', handleOAuthInfo)

  document.addEventListener('keydown', handleDocumentKeydown)
}
