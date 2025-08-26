import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

function withV1(url) {
    const base = (url || 'https://api.deepseek.com').replace(/\/$/, '')
    return base.endsWith('/v1') ? base : base + '/v1'
}

// Cliente configurado para DeepSeek
const client = new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseURL: withV1(process.env.DEEPSEEK_API_URL)
})

// Servicio para interactuar con DeepSeek vía SDK de OpenAI
export async function generateAIResponse(messages) {
    if (!process.env.DEEPSEEK_API_KEY) throw new Error('Falta DEEPSEEK_API_KEY en el entorno')

    const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat'
    const completion = await client.chat.completions.create({
        model,
        messages,
        temperature: 0.7,
    })
    return completion?.choices?.[0]?.message?.content || ''
}
