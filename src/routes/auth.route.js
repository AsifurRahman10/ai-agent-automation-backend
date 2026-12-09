import { Router } from 'express'
import { getMe, login, logout } from '../controller/auth.controller.js'
import checkAuth from '../middleware/checkAuth.js'

const router = Router()

router.post('/login', login)
router.get('/logout', logout)
router.get('/getMe', checkAuth, getMe)

export const AuthRouter = router
