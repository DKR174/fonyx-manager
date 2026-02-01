const fs = require('fs');
const path = require('path');

module.exports = async (client) => {
    const eventsPath = path.join(__dirname, '../events');

    // Verificar si la carpeta existe
    if (!fs.existsSync(eventsPath)) {
        console.warn('⚠️ Carpeta de eventos no encontrada');
        return;
    }

    const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

    if (eventFiles.length === 0) {
        console.warn('⚠️ No se encontraron eventos');
        return;
    }

    for (const file of eventFiles) {
        const filePath = path.join(eventsPath, file);
        try {
            const event = require(filePath);

            // Validar estructura del evento
            if (!event.name || !event.execute) {
                console.warn(`⚠️ Evento ${file} no tiene estructura válida`);
                continue;
            }

            if (event.once) {
                client.once(event.name, (...args) => event.execute(...args, client));
                console.log(`✅ Evento cargado (una sola vez): ${event.name}`);
            } else {
                client.on(event.name, (...args) => event.execute(...args, client));
                console.log(`✅ Evento cargado: ${event.name}`);
            }
        } catch (error) {
            console.error(`❌ Error cargando evento ${file}:`, error.message);
        }
    }

    console.log(`📝 Total de eventos cargados: ${eventFiles.length}`);
};
