import userModel from "../models/user.model.js";
import botModel from "../models/bot.model.js";
import conversationModel from "../models/conversation.model.js";
import { generateAIResponse } from "../services/ai.service.js";



class ChatbotController {

    message = async (req, res) => {
        try {
            const { message } = req.body;
            
            if ( !message.trim() ) {
                return res.status(400).json({ error: 'El campo "message" es requerido.' });
            }

            // 0) Asegurar conversación (nueva o existente)
            const { conversationId } = req.query
            let conversation = null
            if (conversationId) {
                conversation = await conversationModel.findById(conversationId)
            }
            if (!conversation) {
                conversation = await conversationModel.create({ title: 'Nueva conversación' })
            }

            // 1) Guardar mensaje del usuario
            const userMessage = await userModel.create({
                conversation: conversation._id,
                sender: 'user',
                text: message
            });

            // 2) Construir historial mínimo y llamar a IA
            const aiInput = [
                { role: 'system', content: 'Eres un asistente útil.' },
                { role: 'user', content: message }
            ]
            const aiText = await generateAIResponse(aiInput)

            // 3) Guardar respuesta del bot
            const botMessage = await botModel.create({
                conversation: conversation._id,
                text: aiText
            })

            // 4) Responder al cliente
            return res.status(200).json({
                conversationId: conversation._id,
                user: {
                    id: userMessage._id,
                    text: userMessage.text,
                    timestamp: userMessage.timestamp
                },
                bot: {
                    id: botMessage._id,
                    text: botMessage.text,
                    timestamp: botMessage.timestamp
                }
            })

        } catch (error) {
            console.error('Error al procesar el mensaje:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });

        }
    }
}

export default new ChatbotController();