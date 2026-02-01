const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'guildMemberAdd',
    async execute(member) {
        const channelId = process.env.WELCOME_CHANNEL_ID;
        if (!channelId) return;

        const channel = await member.guild.channels.fetch(channelId).catch(() => null);
        if (!channel) return;

        const welcomeMessage = process.env.WELCOME_MESSAGE || '┆ ¡Nos alegra tenerte aquí {user}!\n\n<a:flecha:1464707837136736367> **Miembros:** `{member_count}`';
        const welcomeAuthorTemplate = process.env.WELCOME_AUTHOR || '👋 ¡Saludos, {user_name}!';

        const replacements = {
            '{user}': `<@${member.id}>`,
            '{server}': member.guild.name,
            '{user_name}': member.user.username,
            '{member_count}': String(member.guild.memberCount),
        };

        let parsed = welcomeMessage;
        for (const [key, val] of Object.entries(replacements)) parsed = parsed.replace(new RegExp(key, 'g'), val);

        let parsedAuthor = welcomeAuthorTemplate;
        for (const [key, val] of Object.entries(replacements)) parsedAuthor = parsedAuthor.replace(new RegExp(key, 'g'), val);

        const embed = new EmbedBuilder()
            .setColor('#2b2d31')
            .setTitle('¡Bienvenido a Fonyx!')
            .setDescription(parsed)
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setImage(member.guild.bannerURL({ dynamic: true }) || null)
            .setAuthor({ name: parsedAuthor, iconURL: member.user.displayAvatarURL({ dynamic: true }) })
            .setFooter({ text: '© 2025 Fonyx Services', iconURL: member.guild.iconURL({ dynamic: true }) })
            .setTimestamp();

        channel.send({ embeds: [embed] }).catch(() => { });
    },
};
