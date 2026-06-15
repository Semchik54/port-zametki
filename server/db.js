import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(__dirname, 'data')
const dbPath = path.join(dataDir, 'db.json')

const defaultData = {
  users: [],
  notes: [],
  nextUserId: 1,
  nextNoteId: 1,
}

function ensureDbFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(defaultData, null, 2), 'utf-8')
  }
}

function readDb() {
  ensureDbFile()
  return JSON.parse(fs.readFileSync(dbPath, 'utf-8'))
}

function writeDb(data) {
  ensureDbFile()
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8')
}

export function getUsers() {
  return readDb().users
}

export function getNotes() {
  return readDb().notes
}

export function findUserByEmail(email) {
  return getUsers().find((user) => user.email === email) || null
}

export function findUserById(id) {
  return getUsers().find((user) => user.id === id) || null
}

export function createUser(email, passwordHash) {
  const db = readDb()

  const user = {
    id: db.nextUserId,
    email,
    password_hash: passwordHash,
    created_at: new Date().toISOString(),
  }

  db.nextUserId += 1
  db.users.push(user)
  writeDb(db)

  return user
}

export function getNotesByUserId(userId) {
  return getNotes()
    .filter((note) => note.user_id === userId)
    .sort((a, b) => a.id - b.id)
}

export function createNote(userId, text) {
  const db = readDb()

  const note = {
    id: db.nextNoteId,
    user_id: userId,
    text,
    status: 'active',
    created_at: new Date().toISOString(),
  }

  db.nextNoteId += 1
  db.notes.push(note)
  writeDb(db)

  return note
}

export function findNoteById(noteId, userId) {
  return getNotes().find((note) => note.id === noteId && note.user_id === userId) || null
}

export function updateNoteStatus(noteId, userId, status) {
  const db = readDb()
  const note = db.notes.find((item) => item.id === noteId && item.user_id === userId)

  if (!note) return null

  note.status = status
  writeDb(db)

  return note
}

ensureDbFile()
