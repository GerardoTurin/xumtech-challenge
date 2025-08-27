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
                let numConversations = await conversationModel.countDocuments();    // Se cuenta cuántas conversaciones hay.
                conversation = await conversationModel.create({ title: `Nueva conversación #${numConversations + 1}` })
            }

            // 1) Guardar mensaje del usuario
            const userMessage = await userModel.create({
                conversation: conversation._id,
                sender: 'user',
                text: message
            });

            // 2) Construir historial de conversación y llamar a IA
            // Obtener mensajes previos de la conversación
            const [userMsgs, botMsgs] = await Promise.all([
                userModel.find({ conversation: conversation._id }).sort({ timestamp: 1 }).lean(),
                botModel.find({ conversation: conversation._id }).sort({ timestamp: 1 }).lean()
            ])

            // Unificar en formato { role, content, ts }
            const history = [
                ...userMsgs.map(m => ({ role: 'user', content: m.text, ts: m.timestamp })),
                ...botMsgs.map(m => ({ role: 'assistant', content: m.text, ts: m.timestamp }))
            ].sort((a, b) => new Date(a.ts) - new Date(b.ts))

            // Limitar historial para evitar contextos muy grandes
            const limit = 20;
            const trimmed = history.slice(-limit);

            const aiRequest = [
                { role: 'system', content: 'Ponte en rol de un asistente.' },
                ...trimmed.map(({ role, content }) => ({ role, content })),
                { role: 'user', content: message }
            ]
            const aiResp = await generateAIResponse(aiRequest)

            // 3) Guardar respuesta del bot
            const botMessage = await botModel.create({
                conversation: conversation._id,
                text: aiResp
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







    // Nuevo: Obtener conversación por ID (último mensaje de usuario y bot)
    getConversationById = async (req, res) => {
        try {
            const { id } = req.params;

            if (!id) {
                return res.status(400).json({ error: '"id" No existe.' });
            }

            const conversation = await conversationModel.findById(id).lean();
            if (!conversation) {
                return res.status(404).json({ error: 'Conversación no encontrada.' });
            }

            // Obtenemos el último mensaje del usuario y del bot
            const [lastUser, lastBot] = await Promise.all([
                userModel.findOne({ conversation: id }).sort({ timestamp: -1, _id: -1 }).lean(),
                botModel.findOne({ conversation: id }).sort({ timestamp: -1, _id: -1 }).lean()
            ]);


            // Formateamos la respuesta
            return res.status(200).json({
                conversationId: conversation._id,
                user: lastUser
                    ? { id: lastUser._id, text: lastUser.text, timestamp: lastUser.timestamp }
                    : null,
                bot: lastBot
                    ? { id: lastBot._id, text: lastBot.text, timestamp: lastBot.timestamp }
                    : null
            });
            
        } catch (error) {
            console.error('Error al obtener la conversación:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }
}

export default new ChatbotController();