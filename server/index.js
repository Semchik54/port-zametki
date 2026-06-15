import path from 'path'
import { fileURLToPath } from 'url'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import notesRoutes from './routes/notes.js'
import './db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.use('/api/auth', authRoutes)
app.use('/api/notes', notesRoutes)

app.use(express.static(path.join(__dirname, '../dist')))

app.get(/^(?!\/api).*/, (_req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'))
})

app.use((error, _req, res, _next) => {
  console.error(error)
  res.status(500).json({ message: 'Внутренняя ошибка сервера' })
})

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`)
})
