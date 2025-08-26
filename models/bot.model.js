import { Schema, model } from 'mongoose';


const botSchema = new Schema({
        conversation: {
            type: Schema.Types.ObjectId,
            ref: 'Conversation',
            index: true
        },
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
