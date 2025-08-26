import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'


const app = express()
dotenv.config()



// Middlewares
// Conexión a la base de datos
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Base de datos conectada'))
.catch(err => console.error('Error al conectar a la base de datos', err))





const port = process.env.PORT || 3000



app.listen(port, () => {
    console.log(`App corriendo en el puerto: ${port}`)
})
