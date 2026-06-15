import 'normalize.css'
import './style/index.scss'

import { initAuthModal, updateLoginButton } from './script/authModal.js'
import { restoreSession } from './script/authStore.js'
import { bindNoteItemListeners } from './script/noteActions.js'
import { loadNotes } from './script/notesStore.js'
import { renderAllNotes } from './script/renderNotes.js'
import './script/changeNoteList.js'
import './script/expand.js'
import { initNewNote } from './script/newNote.js'

async function bootstrap() {
  initAuthModal()

  const user = await restoreSession()
  updateLoginButton(user)

  if (user) {
    await loadNotes()
  }

  renderAllNotes()
  initNewNote()

  if (user) {
    bindNoteItemListeners()
  }
}

bootstrap()
