import { isAuthenticated } from './authStore.js'
import { addNote } from './notesStore.js'
import { bindNoteItemListeners } from './noteActions.js'
import { renderAllNotes } from './renderNotes.js'
import { addNoteBtn, noteTextarea } from './domElements.js'

async function handleAddNote() {
  if (!isAuthenticated()) {
    alert('Войдите в аккаунт, чтобы добавлять заметки')
    return
  }

  if (!noteTextarea) return

  try {
    const note = await addNote(noteTextarea.value)

    if (!note) return

    noteTextarea.value = ''
    renderAllNotes()
    bindNoteItemListeners()
  } catch (error) {
    alert(error.message)
  }
}

export function initNewNote() {
  if (!addNoteBtn) return

  addNoteBtn.addEventListener('click', handleAddNote)
}
