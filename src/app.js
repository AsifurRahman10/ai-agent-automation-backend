import express from 'express'
import { AuthRouter } from './routes/auth.route.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.use(
  cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  })
)

app.use(cookieParser())
app.use('/api/v1/auth', AuthRouter)

app.get('/', (req, res) => {
  res.send('Hello, Express!')
})

export default app
