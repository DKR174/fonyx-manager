const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ChannelType, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('info-panel')
        .setDescription('Crea un panel de información (Solo Admins)')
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

        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setDescription('## <:white_book:1467408813551386808> INFORMACION DEL SERVIDOR\n> Selecciona una opción en el menú para ver la información disponible')
            .setFooter({ text: '© 2025 Fonyx Services' });

        const selectMenu = new StringSelectMenuBuilder()
            .setCustomId('info_menu')
            .setPlaceholder('Selecciona una categoría de información...')
            .addOptions(
                {
                    label: 'Metodos de Pago',
                    value: 'info_payment',
                    emoji: '💳',
                    description: 'Métodos de pago disponibles'
                },
                {
                    label: 'Redes Sociales',
                    value: 'info_social',
                    emoji: '🌐',
                    description: 'Nuestras redes sociales'
                }
            );

        const row = new ActionRowBuilder().addComponents(selectMenu);

        try {
            await channel.send({ embeds: [embed], components: [row] });
            await interaction.reply({ content: `✅ Panel de información creado correctamente en ${channel}`, flags: 64 });
        } catch (error) {
            console.error('Error al enviar panel de información:', error);
            await interaction.reply({ content: '❌ Error al enviar el panel. Verifica los permisos del bot.', flags: 64 });
        }
    },
};
