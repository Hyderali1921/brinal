import express from 'express'
import http from 'http'
import { Server } from 'socket.io'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import authRoutes from './routes/auth'

dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
})

const PORT = process.env.PORT || 5000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/brinal'

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Root Route
app.use('/api/auth', authRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Brinal Village REST API', time: new Date() })
})

// Socket.io Real-time notifications connection
io.on('connection', (socket) => {
  console.log(`Citizen connected: ${socket.id}`)

  socket.on('join_grievance_channel', (data) => {
    socket.join(data.channelId)
    console.log(`Citizen socket ${socket.id} joined channel ${data.channelId}`)
  })

  socket.on('disconnect', () => {
    console.log(`Citizen disconnected: ${socket.id}`)
  })
})

// Database Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB database')
    server.listen(PORT, () => {
      console.log(`Brinal Village Backend API running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Database connection failed:', err)
  })
