


class ChatbotController {

    message = (req, res) => {
        console.log('Mensaje recibido');
        return res.status(204).send();
    }
}

export default new ChatbotController();