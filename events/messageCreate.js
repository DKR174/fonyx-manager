const prefix = process.env.PREFIX || '!';

module.exports = {
    name: 'messageCreate',
    async execute(message, client) {
        // Ignorar mensajes de bots
        if (message.author.bot) return;

        // Ignorar mensajes sin prefijo
        if (!message.content.startsWith(prefix)) return;

        // Extraer comando y argumentos
        const args = message.content.slice(prefix.length).trim().split(/ +/);
        const commandName = args.shift().toLowerCase();

        const command = client.prefixCommands.get(commandName);
        if (!command) return;

        try {
            await command.execute(message, args);
        } catch (error) {
            console.error(error);
            message.reply({ content: 'Hubo un error al ejecutar este comando.', ephemeral: true });
        }
    },
};
