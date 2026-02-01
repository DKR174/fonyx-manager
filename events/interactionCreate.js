module.exports = {
    name: 'interactionCreate',
    async execute(interaction, client) {
        // Manejar comandos slash
        if (interaction.isChatInputCommand()) {
            const command = client.slashCommands.get(interaction.commandName);
            if (!command) return;

            try {
                await command.execute(interaction);
            } catch (error) {
                console.error(error);
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'Hubo un error al ejecutar este comando.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'Hubo un error al ejecutar este comando.', ephemeral: true });
                }
            }
        }

        // Manejar botones y select menus de tickets
        if (interaction.isStringSelectMenu() || (interaction.isButton() && interaction.customId.startsWith('ticket'))) {
            const ticketHandler = require('./ticketInteraction');
            try {
                await ticketHandler.execute(interaction, client);
            } catch (error) {
                console.error('Error en handler de tickets:', error);
            }
        }

        // Manejar select menu del panel de información
        if (interaction.isStringSelectMenu() && interaction.customId === 'info_menu') {
            const infoHandler = require('./infoInteraction');
            try {
                await infoHandler.execute(interaction, client);
            } catch (error) {
                console.error('Error en handler de información:', error);
            }
        }

        // Manejar select menu del panel de servicios
        if (interaction.isStringSelectMenu() && interaction.customId === 'services_menu') {
            const servicesHandler = require('./servicesInteraction');
            try {
                await servicesHandler.execute(interaction, client);
            } catch (error) {
                console.error('Error en handler de servicios:', error);
            }
        }

        // Manejar interacciones de pruebas de alianzas
        if ((interaction.isButton() && interaction.customId === 'submit_proof') || (interaction.isModalSubmit() && interaction.customId === 'proof_modal')) {
            const proofsHandler = require('./proofsInteraction');
            try {
                await proofsHandler.execute(interaction, client);
            } catch (error) {
                console.error('Error en handler de pruebas:', error);
                if (!interaction.replied && !interaction.deferred) {
                    await interaction.reply({ content: 'Hubo un error al procesar tu solicitud.', ephemeral: true });
                }
            }
        }
    },
};
