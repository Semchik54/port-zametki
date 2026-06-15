import { Router } from 'express'
import bcrypt from 'bcryptjs'
import {
  createUser,
  findUserByEmail,
  findUserById,
} from '../db.js'
import { authMiddleware, createToken } from '../middleware/auth.js'

const router = Router()

router.post('/register', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  if (!email || !password) {
    return res.status(400).json({ message: 'Email и пароль обязательны' })
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Пароль должен быть не короче 6 символов' })
  }

  if (findUserByEmail(email)) {
    return res.status(409).json({ message: 'Пользователь с таким email уже существует' })
  }

  const passwordHash = bcrypt.hashSync(password, 10)
  const user = createUser(email, passwordHash)
  const token = createToken({ id: user.id, email: user.email })

  return res.status(201).json({
    token,
    user: { id: user.id, email: user.email },
  })
})

router.post('/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  if (!email || !password) {
    return res.status(400).json({ message: 'Email и пароль обязательны' })
  }

  const user = findUserByEmail(email)

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ message: 'Неверный email или пароль' })
  }

  const token = createToken({ id: user.id, email: user.email })

  return res.json({
    token,
    user: { id: user.id, email: user.email },
  })
})

router.get('/me', authMiddleware, (req, res) => {
  const user = findUserById(req.user.userId)

  if (!user) {
    return res.status(404).json({ message: 'Пользователь не найден' })
  }

  return res.json({
    user: {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
    },
  })
})

export default router
