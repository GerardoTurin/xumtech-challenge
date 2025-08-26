import { Schema, model } from 'mongoose';


const userSchema = new Schema({
        conversation: {
            type: Schema.Types.ObjectId,
            ref: 'Conversation',
            index: true
        },
        sender: {
            type: String,
            required: true,
            enum: ['user'],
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

export default model('User', userSchema);

