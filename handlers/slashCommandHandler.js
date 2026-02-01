const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = async (client) => {
    const slashPath = path.join(__dirname, '../commands', 'slash');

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

    for (const file of slashFiles) {
        const filePath = path.join(slashPath, file);
        try {
            const command = require(filePath);

            // Validar estructura del comando
            if (!command.data || !command.execute) {
                console.warn(`⚠️ Comando slash ${file} no tiene estructura válida`);
                continue;
            }

            client.slashCommands.set(command.data.name, command);
            console.log(`✅ Comando slash cargado: ${command.data.name}`);
        } catch (error) {
            console.error(`❌ Error cargando comando slash ${file}:`, error.message);
        }
    }

    console.log(`📝 Total de comandos slash cargados: ${client.slashCommands.size}`);
};
