import { Schema, model } from 'mongoose';


const botSchema = new Schema({
        text: {
            type: String,
            required: true
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
});

export default model('Bot', botSchema);
