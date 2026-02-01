const { Client, Collection, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

// Importar handlers
const slashCommandHandler = require('./handlers/slashCommandHandler');
const prefixCommandHandler = require('./handlers/prefixCommandHandler');
const eventsHandler = require('./handlers/eventsHandler');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
    ],
});

// Inicializar colecciones para comandos
client.commands = new Collection();
client.slashCommands = new Collection();
client.prefixCommands = new Collection();

// Cargar handlers
(async () => {
    console.log('📂 Cargando eventos...');
    await eventsHandler(client);

    console.log('\n🔸 Cargando comandos slash...');
    await slashCommandHandler(client);

    console.log('\n🔹 Cargando comandos prefix...');
    await prefixCommandHandler(client);

    console.log('\n✅ Iniciando bot...\n');
    // Conectar a Discord
    client.login(process.env.TOKEN);
})();
