const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('review')
        .setDescription('Envía una reseña de servicio')
        .addStringOption(option =>
            option
                .setName('Estrellas')
                .setDescription('Cantidad de estrellas (1-5)')
                .setRequired(true)
                .addChoices(
                    { name: '1 ⭐', value: '1' },
                    { name: '2 ⭐⭐', value: '2' },
                    { name: '3 ⭐⭐⭐', value: '3' },
                    { name: '4 ⭐⭐⭐⭐', value: '4' },
                    { name: '5 ⭐⭐⭐⭐⭐', value: '5' }
                )
        )
        .addStringOption(option =>
            option
                .setName('Comentario')
                .setDescription('Tu comentario sobre el servicio')
                .setRequired(false)
        )
        .addStringOption(option =>
            option
                .setName('Staff Calificado')
                .setDescription('Nombre del staff que te atendió')
                .setRequired(false)
        ),
    async execute(interaction) {
        const stars = interaction.options.getString('Estrellas');
        const comment = interaction.options.getString('Comentario') || 'Sin comentario proporcionado.';
        const staff = interaction.options.getString('Staff Calificado') || 'No especificado';
        const reviewChannelId = '1123456789012345678'; // Reemplaza con el ID real del canal de reseñas

        const reviewEmbed = new EmbedBuilder()
            .setTitle('Nueva Reseña de Servicio')
            .setColor('#FFFF00') // color amarillo
            .addFields(
                { name: 'Estrellas', value: '⭐'.repeat(parseInt(stars)), inline: true },
                { name: 'Comentario', value: comment, inline: false },
                { name: 'Staff Calificado', value: staff, inline: true },
                { name: 'Usuario', value: `<@${interaction.user.id}>`, inline: true }
            )
            .setTimestamp();
        const reviewChannel = await interaction.client.channels.fetch(reviewChannelId);
        if (reviewChannel) {
            await reviewChannel.send({ embeds: [reviewEmbed] });
            await interaction.reply({ content: '¡Gracias por tu reseña! Ha sido enviada con éxito.', ephemeral: true });
        } else {
            await interaction.reply({ content: 'Error al enviar la reseña. Por favor, contacta al soporte.', ephemeral: true });
        }
    },
};