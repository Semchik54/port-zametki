import { completeNote, deleteNote } from './notesStore.js'
import { renderAllNotes } from './renderNotes.js'
import { newNoteList } from './domElements.js'

let listenersAbortController = null

async function handleComplete(id) {
  try {
    await completeNote(id)
    renderAllNotes()
    bindNoteItemListeners()
  } catch (error) {
    alert(error.message)
  }
}

async function handleDelete(id) {
  try {
    await deleteNote(id)
    renderAllNotes()
    bindNoteItemListeners()
  } catch (error) {
    alert(error.message)
  }
}

export function bindNoteItemListeners() {
  if (!newNoteList) return

  unbindNoteItemListeners()

  listenersAbortController = new AbortController()
  const { signal } = listenersAbortController

  newNoteList.querySelectorAll('.main__list-item--new[data-id]').forEach((item) => {
    const id = Number(item.dataset.id)
    const completeBtn = item.querySelector('.main__item-complete')
    const deleteBtn = item.querySelector('.main__item-delete')

    completeBtn?.addEventListener('click', () => handleComplete(id), { signal })
    deleteBtn?.addEventListener('click', () => handleDelete(id), { signal })
  })
}

export function unbindNoteItemListeners() {
  listenersAbortController?.abort()
  listenersAbortController = null
}
