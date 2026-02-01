module.exports = {
    name: 'ready',
    once: true,
    async execute(client) {
        console.log(`✅ Bot conectado como ${client.user.tag}`);
        client.user.setActivity('tu servidor', { type: 'WATCHING' });

        // Registrar comandos slash
        const deployCommands = require('../handlers/deployCommands');
        await deployCommands(client);
    },
};
