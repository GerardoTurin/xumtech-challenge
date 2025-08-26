import express from 'express'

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
    }

    _routes() {
        // Define tus rutas aquí
        this.app.get('/health', (req, res) => {
            res.json({ ok: true })
        })
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(`App corriendo en el puerto: ${this.port}`)
        })
    }
}
