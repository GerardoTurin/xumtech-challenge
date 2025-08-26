import mongoose from 'mongoose'

export async function connectDB(uri) {
    if (!uri) throw new Error('MONGODB_URI no está definido')

    try {
        await mongoose.connect(uri)
        console.log('Base de datos conectada')
    } catch (err) {
        console.error('Error al conectar a la base de datos', err)
        throw err
    }
}
