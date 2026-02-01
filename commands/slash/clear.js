// comando /clear
const { SlashCommandBuilder, PermissionFlagsBits, ChannelType } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Elimina un número específico de mensajes en el canal actual')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
        .addIntegerOption(option =>
            option
                .setName('cantidad')
                .setDescription('Número de mensajes a eliminar (1-100)')
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)
        ),
    async execute(interaction) {
        const cantidad = interaction.options.getInteger('cantidad');

        // Validar que se ejecute en un canal de texto de servidor
        const channel = interaction.channel;
        if (!channel || channel.type !== ChannelType.GuildText) {
            return interaction.reply({ content: '❌ Este comando solo puede usarse en canales de texto del servidor.', ephemeral: true });
        }

        try {
            const mensajesEliminados = await channel.bulkDelete(cantidad, true);
            const cantidadEliminada = mensajesEliminados?.size ?? 0;

            await interaction.reply({
                content: `✅ Se han eliminado ${cantidadEliminada} mensajes.`,
                ephemeral: true,
            });
        } catch (error) {
            console.error('Error en /clear:', error);
            await interaction.reply({ content: '❌ Ocurrió un error al intentar eliminar los mensajes. Asegúrate de que los mensajes no tengan más de 14 días.', ephemeral: true });
        }
    }
};