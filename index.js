import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import { Server } from './server/Server.js'

dotenv.config()

// Conexión a la base de datos
await connectDB(process.env.MONGODB_URI)

// Inicializar y arrancar el servidor
const port = process.env.PORT || 3000
const server = new Server({ port })
server.start()
