# Chatbot Backend (Express + MongoDB + DeepSeek)

API backend minimalista para un chatbot. Expone endpoints HTTP usando Express, persiste conversaciones en MongoDB y genera respuestas de IA integrándose con el modelo de DeepSeek a través del SDK de OpenAI.

## Características

- Express con middleware JSON y CORS habilitado
- MongoDB para almacenar conversaciones y mensajes
- Rutas:
  - `POST /bot/message` envía un mensaje del usuario y devuelve la respuesta del bot
  - `GET /bot/conversations/:id` obtiene el último mensaje de usuario y bot de una conversación
- Cliente de IA configurable mediante variables de entorno (DeepSeek)

## Estructura del proyecto

- `index.js`: arranque de la app (dotenv, DB, servidor)
- `server/Server.js`: configuración de Express y rutas
- `config/db.js`: conexión a MongoDB con Mongoose
- `routes/chatbot.routes.js`: definición de endpoints del chatbot
- `controllers/chatbot.controller.js`: lógica de negocio
- `services/ai.service.js`: cliente de IA (DeepSeek via OpenAI SDK)
- `models/*.model.js`: esquemas Mongoose (`Conversation`, `User`, `Bot`)
- `docker-compose.yaml`: servicio de MongoDB (solo Base de Datos)

## Requisitos

- Node.js 18+ y npm
- Docker y Docker Compose (para levantar MongoDB como contenedor)

Notas:

- `MONGODB_URI` apunta a `localhost:27017` porque el contenedor de MongoDB hace port-forward al host (ver docker-compose).
- Si usas otro puerto/host, actualiza la URI en consecuencia.

## Cómo clonar y arrancar

1. Clonar el repositorio

```powershell
git clone <URL-del-repo>
cd <carpeta-del-repo>/backend
```

1. Instalar dependencias

```powershell
npm install
```

1. Levantar MongoDB con Docker

```powershell
# Levanta solo el servicio de base de datos definido en docker-compose.yaml
docker compose up -d db
# Verifica que el contenedor esté corriendo
docker compose ps
```

1. Configurar variables de entorno

- Copia y ajusta el contenido sugerido en `.env`.

1. Ejecutar la API

- Desarrollo:

```powershell
npm run dev
```

- Producción:

```powershell
npm start
```
