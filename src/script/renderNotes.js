import { getActiveNotes, getArchiveNotes } from './notesStore.js'
import {
  archiveNotesList,
  archiveTemplate,
  chekerOverflow,
  newNoteList,
  newNoteTemplate,
} from './domElements.js'
import { adjustListHeight } from './listHeight.js'

const ARCHIVE_STATUS_TEXT = {
  completed: 'выполнено',
  deleted: 'удалено',
}

function createActiveNoteElement(note) {
  const fragment = newNoteTemplate.content.cloneNode(true)
  const item = fragment.querySelector('.main__list-item')

  item.dataset.id = String(note.id)
  item.querySelector('.main__item-text').textContent = note.text

  return fragment
}

function createArchiveNoteElement(note) {
  const fragment = archiveTemplate.content.cloneNode(true)
  const item = fragment.querySelector('.main__list-item')

  item.dataset.id = String(note.id)
  item.querySelector('.main__item-text').textContent = note.text
  item.querySelector('.main__item-status').textContent = ARCHIVE_STATUS_TEXT[note.status] || ''

  return fragment
}

function renderList({ list, notes, placeholderText, createElement, insertBefore = null }) {
  if (!list) return

  list.querySelectorAll('.main__list-item[data-id]').forEach((item) => {
    item.remove()
  })

  const placeholder = list.querySelector('.main__list-item--first')

  if (notes.length === 0) {
    if (placeholder) {
      placeholder.style.display = ''
      placeholder.querySelector('.main__item-text').textContent = placeholderText
    }

    return
  }

  if (placeholder) {
    placeholder.style.display = 'none'
  }

  notes.forEach((note) => {
    const noteElement = createElement(note)

    if (insertBefore && insertBefore.parentElement === list) {
      list.insertBefore(noteElement, insertBefore)
    } else {
      list.appendChild(noteElement)
    }
  })
}

export function renderActiveNotes() {
  renderList({
    list: newNoteList,
    notes: getActiveNotes(),
    placeholderText: 'Здесь будут ваши заметки',
    createElement: createActiveNoteElement,
    insertBefore: chekerOverflow,
  })
}

export function renderArchiveNotes() {
  renderList({
    list: archiveNotesList,
    notes: getArchiveNotes(),
    placeholderText: 'Здесь будут архивные заметки',
    createElement: createArchiveNoteElement,
  })

  adjustListHeight(archiveNotesList)
}

export function renderAllNotes() {
  renderActiveNotes()
  renderArchiveNotes()
}
