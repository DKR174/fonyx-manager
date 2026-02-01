const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('proofs')
        .setDescription('Envía el panel de pruebas de alianzas')
        .setDefaultMemberPermissions(0),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setTitle('<:proof:1466420239980953797> Sistema de Pruebas')
            .setDescription('> Presiona el botón para enviar tu prueba de alianza.\n\n**Instrucciones:**\n1. Haz clic en el botón "Enviar Prueba".\n2. Completa el formulario con el link permanente de invitación de tu servidor de alianza.\n3. Envía el formulario y espera la revisión por parte del equipo.')
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({ text: '© 2025 Fonyx Services' });

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('submit_proof')
                    .setLabel('Enviar Prueba')
                    .setStyle(ButtonStyle.Secondary)
                    .setEmoji('<:send_proof:1466421281372242041> ')
            );

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: false });
    },
};
