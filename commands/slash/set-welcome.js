const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('test-welcome')
        .setDescription('Envía un mensaje de bienvenida de prueba al canal configurado en .env')
        .addChannelOption(opt => opt.setName('channel').setDescription('Canal donde enviar la prueba (opcional)').setRequired(false)),
    async execute(interaction) {
        const targetChannel = interaction.options.getChannel('channel');

        // Si se pasa un canal, lo usaré temporalmente sobre la variable de entorno
        const originalChannelEnv = process.env.WELCOME_CHANNEL_ID;
        if (targetChannel) process.env.WELCOME_CHANNEL_ID = targetChannel.id;

        try {
            const guildEvent = require('../../events/guildMemberAdd');
            const member = await interaction.guild.members.fetch(interaction.user.id);

            if (!member) {
                return interaction.reply({ content: '❌ No se pudo recuperar el miembro.', ephemeral: true });
            }

            // Invocar el handler del evento como si el usuario se uniera
            await guildEvent.execute(member);

            await interaction.reply({ content: `✅ Evento \'guildMemberAdd\' ejecutado para ${interaction.user.tag}.`, ephemeral: true });
        } catch (err) {
            console.error('Error ejecutando evento guildMemberAdd:', err);
            await interaction.reply({ content: '❌ Ocurrió un error al ejecutar el evento de bienvenida.', ephemeral: true });
        } finally {
            // Restaurar la variable de entorno
            process.env.WELCOME_CHANNEL_ID = originalChannelEnv;
        }
    }
};
