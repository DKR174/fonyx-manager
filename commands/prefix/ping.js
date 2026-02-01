module.exports = {
    name: 'ping',
    description: 'Responde con pong',
    async execute(message, args) {
        await message.reply(`🏓 Pong! Latencia: ${message.client.ws.ping}ms`);
    },
};
