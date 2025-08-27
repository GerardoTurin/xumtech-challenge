import { Router } from "express";
import chatbotController from "../controllers/chatbot.controller.js";


class ChatBotRoutes {
    constructor() {
        this.router = Router();
        this._routes();
    }

    _routes() {
        this.router.post('/message', chatbotController.message);
        this.router.get('/conversations/:id', chatbotController.getConversationById);
    }

}

export default new ChatBotRoutes().router;
