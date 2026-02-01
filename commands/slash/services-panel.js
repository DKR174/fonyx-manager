const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ChannelType, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('services-panel')
        .setDescription('Crea un panel de servicios (Solo Admins)')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(option =>
            option
                .setName('canal')
                .setDescription('Canal donde se enviará el panel de servicios')
                .setRequired(true)
                .addChannelTypes(ChannelType.GuildText)
        ),

    async execute(interaction) {
        const channel = interaction.options.getChannel('canal');

        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setDescription('## ✨ Panel de Servicios\n> Selecciona un servicio para ver detalles y cómo solicitarlo')
            .setFooter({ text: '© 2025 Fonyx Services' });

        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId('services_menu')
            .setPlaceholder('Selecciona un servicio...')
            .addOptions(
                {
                    label: 'Miembros de Discord',
                    value: 'service_members',
                    emoji: '👥',
                    description: 'Compra miembros para tu servidor de Discord'
                },
                {
                    label: 'Desarrollo Web',
                    value: 'service_webdev',
                    emoji: '🌐',
                    description: 'Servicios de desarrollo web'
                },
                {
                    label: 'Bots de Discord',
                    value: 'service_bots',
                    emoji: '🤖',
                    description: 'Creación y personalización de bots de Discord'
                },
                {
                    label: 'Servidores de Discord',
                    value: 'service_servers',
                    emoji: '🖥️',
                    description: 'Creacion y configuración de servidores de Discord'
                },
                {
                    label: 'Plantillas de Texto',
                    value: 'service_texttemplates',
                    emoji: '📄',
                    description: 'Plantillas de texto personalizadas'
                }
            );

        const row = new ActionRowBuilder().addComponents(selectMenu);

        try {
            await channel.send({ embeds: [embed], components: [row] });
            await interaction.reply({ content: `✅ Panel de servicios creado correctamente en ${channel}`, flags: 64 });
        } catch (error) {
            console.error('Error al enviar panel de servicios:', error);
            await interaction.reply({ content: '❌ Error al enviar el panel. Verifica los permisos del bot.', flags: 64 });
        }
    },
};
