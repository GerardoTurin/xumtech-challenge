import { Schema, model } from 'mongoose'

const conversationSchema = new Schema({
    title: { type: String },
    createdAt: { type: Date, default: Date.now }
})

export default model('Conversation', conversationSchema)
