import { apiRequest } from './api.js'
import { isAuthenticated } from './authStore.js'

let notes = []

export function getNotes() {
  return notes
}

export function getActiveNotes() {
  return notes.filter((note) => note.status === 'active')
}

export function getArchiveNotes() {
  return notes.filter((note) => note.status !== 'active')
}

export async function loadNotes() {
  if (!isAuthenticated()) {
    notes = []
    return notes
  }

  const data = await apiRequest('/notes')
  notes = data.notes
  return notes
}

export async function addNote(text) {
  const trimmedText = text.trim()

  if (!trimmedText) return null

  const data = await apiRequest('/notes', {
    method: 'POST',
    body: JSON.stringify({ text: trimmedText }),
  })

  notes.push(data.note)

  return data.note
}

export async function completeNote(id) {
  const data = await apiRequest(`/notes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'completed' }),
  })

  const index = notes.findIndex((note) => note.id === id)

  if (index !== -1) {
    notes[index] = data.note
  }

  return true
}

export async function deleteNote(id) {
  const data = await apiRequest(`/notes/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'deleted' }),
  })

  const index = notes.findIndex((note) => note.id === id)

  if (index !== -1) {
    notes[index] = data.note
  }

  return true
}

export function clearNotes() {
  notes = []
}
