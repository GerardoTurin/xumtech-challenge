import express from 'express'
import chatbotRoutes from '../routes/chatbot.routes.js'
import cors from 'cors'

export class Server {
    constructor({ port = 3000 } = {}) {
        this.app = express()
        this.port = port


        this._middlewares()
        this._routes()
    }

    _middlewares() {
        // Registrar middlewares aquí
        this.app.use(express.json())
        this.app.use(cors())
    }

    _routes() {
        // Define tus rutas aquí
        /* this.app.get('/bot', (req, res) => {
            res.json({ ok: true })
        }) */

         // Montar rutas del chatbot
        this.app.use('/bot', chatbotRoutes)
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`App corriendo en el puerto: ${this.port}`)
        })
    }
}
