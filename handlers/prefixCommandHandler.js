const fs = require('fs');
const path = require('path');

module.exports = async (client) => {
    const prefixPath = path.join(__dirname, '../commands', 'prefix');

    // Verificar si la carpeta existe
    if (!fs.existsSync(prefixPath)) {
        console.warn('⚠️ Carpeta de comandos prefix no encontrada');
        return;
    }

    const prefixFiles = fs.readdirSync(prefixPath).filter(file => file.endsWith('.js'));

    if (prefixFiles.length === 0) {
        console.warn('⚠️ No se encontraron comandos prefix');
        return;
    }

    for (const file of prefixFiles) {
        const filePath = path.join(prefixPath, file);
        try {
            const command = require(filePath);

            // Validar estructura del comando
            if (!command.name || !command.execute) {
                console.warn(`⚠️ Comando prefix ${file} no tiene estructura válida`);
                continue;
            }

            client.prefixCommands.set(command.name, command);
            console.log(`✅ Comando prefix cargado: ${command.name}`);
        } catch (error) {
            console.error(`❌ Error cargando comando prefix ${file}:`, error.message);
        }
    }

    console.log(`📝 Total de comandos prefix cargados: ${client.prefixCommands.size}`);
};
