const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits, roleMention, userMention } = require('discord.js');
const fs = require('fs');
const path = require('path');

// Ruta del archivo de tickets
const ticketsFile = path.join(__dirname, '../data/tickets.json');
const dataDir = path.join(__dirname, '../data');

// Crear directorio si no existe
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Crear archivo si no existe
if (!fs.existsSync(ticketsFile)) {
    fs.writeFileSync(ticketsFile, JSON.stringify({}));
}

// Leer tickets
function getTickets() {
    const data = fs.readFileSync(ticketsFile, 'utf8');
    return JSON.parse(data);
}

// Guardar tickets
function saveTickets(data) {
    fs.writeFileSync(ticketsFile, JSON.stringify(data, null, 2));
}

// Información de categorías
const categories = {
    soporte_general: {
        name: 'Soporte General',
        emoji: '⚙️',
        color: '#0099ff'
    },
    comprar: {
        name: 'Comprar',
        emoji: '🛒',
        color: '#00ff00'
    },
    contratar: {
        name: 'Contratar',
        emoji: '📋',
        color: '#ff9900'
    }
};

module.exports = {
    execute: async (interaction, client) => {
        // Manejar select menu de categorías
        if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_category') {
            const category = interaction.values[0];
            const member = interaction.member;
            const categoryInfo = categories[category];

            try {
                // Crear canal de ticket
                const ticketNumber = Math.floor(Math.random() * 10000);
                const channelName = `ticket-${ticketNumber}`;

                const ticketChannel = await interaction.guild.channels.create({
                    name: channelName,
                    type: ChannelType.GuildText,
                    parent: null,
                    permissionOverwrites: [
                        {
                            id: interaction.guild.id,
                            deny: [PermissionFlagsBits.ViewChannel],
                        },
                        {
                            id: member.id,
                            allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory],
                        }
                    ],
                });

                // Crear embed del ticket
                const ticketEmbed = new EmbedBuilder()
                    .setColor(categoryInfo.color)
                    .setTitle(`${categoryInfo.emoji} ${categoryInfo.name}`)
                    .setDescription(`Gracias por abrir un ticket, ${userMention(member.id)}!\n\nUn miembro del staff se unirá pronto para ayudarte.`)
                    .addFields(
                        { name: 'Categoría', value: categoryInfo.name, inline: true },
                        { name: 'Usuario', value: member.user.username, inline: true },
                        { name: 'ID del Ticket', value: `#${ticketNumber}`, inline: true }
                    )
                    .setFooter({ text: '© 2025 Fonyx Services' })
                    .setTimestamp();

                // Botones
                const closeButton = new ButtonBuilder()
                    .setCustomId(`ticket_close_${ticketChannel.id}`)
                    .setLabel('Cerrar')
                    .setEmoji({ id: '1464810526373838899' })
                    .setStyle(ButtonStyle.Secondary);

                const claimButton = new ButtonBuilder()
                    .setCustomId(`ticket_claim_${ticketChannel.id}`)
                    .setLabel('Reclamar')
                    .setEmoji({ id: '1464913812804210750' })
                    .setStyle(ButtonStyle.Secondary);

                const row = new ActionRowBuilder()
                    .addComponents(closeButton, claimButton);

                // Enviar mensaje en el ticket
                await ticketChannel.send({
                    embeds: [ticketEmbed],
                    components: [row]
                });

                // Guardar en registro
                const tickets = getTickets();
                tickets[ticketChannel.id] = {
                    userId: member.id,
                    category: category,
                    createdAt: new Date().toISOString(),
                    claimed: false,
                    claimedBy: null
                };
                saveTickets(tickets);

                // Responder al usuario
                await interaction.reply({
                    content: `✅ Tu ticket ha sido creado en ${ticketChannel}`,
                    flags: 64
                });

            } catch (error) {
                console.error('Error al crear ticket:', error);
                try {
                    await interaction.reply({
                        content: '❌ Hubo un error al crear el ticket',
                        flags: 64
                    });
                } catch (replyError) {
                    console.error('Error al responder:', replyError.code);
                }
            }
        }

        // Manejar botón de cerrar
        if (interaction.isButton() && interaction.customId.startsWith('ticket_close_')) {
            const channelId = interaction.customId.split('_')[2];

            if (interaction.channel.id !== channelId) {
                return await interaction.reply({
                    content: '❌ No puedes hacer esto aquí',
                    flags: 64
                });
            }

            try {
                const tickets = getTickets();
                delete tickets[channelId];
                saveTickets(tickets);

                await interaction.reply({
                    content: '⏳ El ticket se cerrará en 5 segundos...'
                });

                setTimeout(async () => {
                    await interaction.channel.delete();
                }, 5000);

            } catch (error) {
                console.error('Error al cerrar ticket:', error);
                await interaction.reply({
                    content: '❌ Hubo un error al cerrar el ticket',
                    flags: 64
                });
            }
        }

        // Manejar botón de reclamar
        if (interaction.isButton() && interaction.customId.startsWith('ticket_claim_')) {
            const channelId = interaction.customId.split('_')[2];

            if (interaction.channel.id !== channelId) {
                return await interaction.reply({
                    content: '❌ No puedes hacer esto aquí',
                    flags: 64
                });
            }

            try {
                const tickets = getTickets();
                const ticket = tickets[channelId];

                if (!ticket) {
                    return await interaction.reply({
                        content: '❌ Este ticket no existe en el registro',
                        flags: 64
                    });
                }

                if (ticket.claimed) {
                    return await interaction.reply({
                        content: `❌ Este ticket ya fue reclamado por ${userMention(ticket.claimedBy)}`,
                        flags: 64
                    });
                }

                // Actualizar ticket
                ticket.claimed = true;
                ticket.claimedBy = interaction.user.id;
                saveTickets(tickets);

                // Actualizar permisos del canal
                await interaction.channel.permissionOverwrites.edit(interaction.user.id, {
                    ViewChannel: true,
                    SendMessages: true,
                    ReadMessageHistory: true
                });

                const claimEmbed = new EmbedBuilder()
                    .setColor('#00ff00')
                    .setTitle('✅ Ticket Reclamado')
                    .setDescription(`${userMention(interaction.user.id)} ha reclamado este ticket`)
                    .setTimestamp();

                await interaction.reply({
                    embeds: [claimEmbed]
                });

            } catch (error) {
                console.error('Error al reclamar ticket:', error);
                await interaction.reply({
                    content: '❌ Hubo un error al reclamar el ticket',
                    flags: 64
                });
            }
        }
    }
};
