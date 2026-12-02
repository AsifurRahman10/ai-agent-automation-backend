import mongoose from 'mongoose'
import app from './app.js'
import dotenv from 'dotenv'

dotenv.config()

let server
const port = Number(process.env.PORT) || 3000

const startServer = async () => {
  const mongoUrl = process.env.MONGODB_URL
  if (!mongoUrl) {
    throw new Error(
      'MONGODB_URL is required. Set it in the environment or a .env file.'
    )
  }

  await mongoose.connect(mongoUrl)
  console.log('Server is connected to MongoDB')

  server = app.listen(port, () => {
    console.log(`App is listening on port ${port}`)
  })
}

process.on('uncaughtException', (err) => {
  console.log('Uncaught Exception received. Server shuting down', err)

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }

  process.exit(1)
})
process.on('unhandledRejection', (err) => {
  console.log('Unhandled rejection received. Server shuting down', err)

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }

  process.exit(1)
})
process.on('SIGTERM', (err) => {
  console.log('Sigterm signal received. Server shuting down', err)

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }

  process.exit(1)
})
startServer().catch((error) => {
  console.error('Failed to start server:', error)
  process.exitCode = 1
})
