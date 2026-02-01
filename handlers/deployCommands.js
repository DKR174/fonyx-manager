const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');
require('dotenv').config();

module.exports = async (client) => {
    const slashPath = path.join(__dirname, '../commands', 'slash');
    const commands = [];

    // Verificar si la carpeta existe
    if (!fs.existsSync(slashPath)) {
        console.warn('⚠️ Carpeta de comandos slash no encontrada');
        return;
    }

    const slashFiles = fs.readdirSync(slashPath).filter(file => file.endsWith('.js'));

    if (slashFiles.length === 0) {
        console.warn('⚠️ No se encontraron comandos slash');
        return;
    }

    // Cargar datos de comandos
    for (const file of slashFiles) {
        const filePath = path.join(slashPath, file);
        try {
            const command = require(filePath);

            if (!command.data || !command.execute) {
                console.warn(`⚠️ Comando slash ${file} no tiene estructura válida`);
                continue;
            }

            commands.push(command.data.toJSON());
            console.log(`✅ Comando slash cargado: ${command.data.name}`);
        } catch (error) {
            console.error(`❌ Error cargando comando slash ${file}:`, error.message);
        }
    }

    // Registrar comandos en Discord
    try {
        console.log(`\n📡 Registrando ${commands.length} comandos slash en Discord...`);

        const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

        // Obtener el ID del bot
        const botId = client.user?.id;
        if (!botId) {
            console.error('❌ No se pudo obtener el ID del bot');
            return;
        }

        // Si se especifica GUILD_ID en .env, registrar en ese guild (despliegue instantáneo)
        const guildId = process.env.GUILD_ID;
        if (guildId) {
            const data = await rest.put(
                Routes.applicationGuildCommands(botId, guildId),
                { body: commands },
            );
            console.log(`✅ ${data.length} comandos slash registrados en el servidor ${guildId} (registro instantáneo)`);
            // Eliminar comandos globales que tengan el mismo nombre para evitar duplicados en Discord
            try {
                const globalCommands = await rest.get(Routes.applicationCommands(botId));
                const names = commands.map(c => c.name);
                for (const gcmd of globalCommands) {
                    if (names.includes(gcmd.name)) {
                        await rest.delete(Routes.applicationCommand(botId, gcmd.id));
                        console.log(`🗑️ Eliminado comando global duplicado: ${gcmd.name}`);
                    }
                }
            } catch (err) {
                console.warn('⚠️ No se pudieron limpiar comandos globales:', err.message);
            }
            return;
        }

        // Registrar comandos globales (tarda en propagarse)
        const data = await rest.put(
            Routes.applicationCommands(botId),
            { body: commands },
        );

        console.log(`✅ ${data.length} comandos slash registrados globalmente`);

    } catch (error) {
        console.error('❌ Error al registrar comandos slash:', error.message);
    }
};
