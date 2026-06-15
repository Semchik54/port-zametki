import { Router } from 'express'
import {
  createNote,
  findNoteById,
  getNotesByUserId,
  updateNoteStatus,
} from '../db.js'
import { authMiddleware } from '../middleware/auth.js'

const router = Router()

router.use(authMiddleware)

function formatNote(note) {
  return {
    id: note.id,
    text: note.text,
    status: note.status,
  }
}

router.get('/', (req, res) => {
  const notes = getNotesByUserId(req.user.userId).map(formatNote)
  return res.json({ notes })
})

router.post('/', (req, res) => {
  const text = String(req.body.text || '').trim()

  if (!text) {
    return res.status(400).json({ message: 'Текст заметки не может быть пустым' })
  }

  const note = createNote(req.user.userId, text)

  return res.status(201).json({ note: formatNote(note) })
})

router.patch('/:id', (req, res) => {
  const noteId = Number(req.params.id)
  const status = String(req.body.status || '')

  if (!['completed', 'deleted'].includes(status)) {
    return res.status(400).json({ message: 'Недопустимый статус заметки' })
  }

  const existingNote = findNoteById(noteId, req.user.userId)

  if (!existingNote) {
    return res.status(404).json({ message: 'Заметка не найдена' })
  }

  if (existingNote.status !== 'active') {
    return res.status(400).json({ message: 'Заметку можно изменить только из активных' })
  }

  const note = updateNoteStatus(noteId, req.user.userId, status)

  return res.json({ note: formatNote(note) })
})

export default router
