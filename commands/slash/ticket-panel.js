const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ChannelType, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ticket-panel')
        .setDescription('Crea un panel de tickets (Solo Admins)')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(option =>
            option
                .setName('canal')
                .setDescription('Canal donde se enviará el panel')
                .setRequired(true)
                .addChannelTypes(ChannelType.GuildText)
        ),

    async execute(interaction) {
        const channel = interaction.options.getChannel('canal');

        // Crear embed del panel
        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setTitle('<:white_tickets:1464753843849003018> Sistema de Soporte')
            .setDescription('> Selecciona una categoría para abrir un ticket')
            .setFooter({ text: '© 2025 Fonyx Services' });
        // Crear select menu
        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId('ticket_category')
            .setPlaceholder('Selecciona una categoría...')
            .addOptions(
                {
                    label: 'Soporte General',
                    value: 'soporte_general',
                    emoji: '⚙️',
                    description: 'Obtén soporte general'
                },
                {
                    label: 'Comprar',
                    value: 'comprar',
                    emoji: '🛒',
                    description: 'Comprar productos'
                },
                {
                    label: 'Contratar',
                    value: 'contratar',
                    emoji: '📋',
                    description: 'Servicios de contratación'
                }
            );

        const row = new ActionRowBuilder()
            .addComponents(selectMenu);

        // Enviar mensaje al canal especificado
        try {
            await channel.send({
                embeds: [embed],
                components: [row]
            });

            await interaction.reply({
                content: `✅ Panel de tickets creado correctamente en ${channel}`,
                flags: 64
            });
        } catch (error) {
            console.error('Error al enviar panel:', error);
            await interaction.reply({
                content: '❌ Error al enviar el panel. Verifica los permisos del bot.',
                flags: 64
            });
        }
    },
};
