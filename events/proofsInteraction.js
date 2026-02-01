const {
    ModalBuilder,
    TextInputBuilder,
    TextInputStyle,
    ActionRowBuilder,
    EmbedBuilder,
    PermissionFlagsBits,
} = require('discord.js');
const fs = require('fs');
const path = require('path');

const proofsFile = path.join(__dirname, '../data/proofs.json');

// Leer pruebas
function getProofs() {
    if (!fs.existsSync(proofsFile)) {
        fs.writeFileSync(proofsFile, JSON.stringify([]));
    }
    const data = fs.readFileSync(proofsFile, 'utf8');
    return JSON.parse(data);
}

// Guardar pruebas
function saveProofs(data) {
    fs.writeFileSync(proofsFile, JSON.stringify(data, null, 2));
}

module.exports = {
    execute: async (interaction, client) => {
        // Manejar botón de enviar prueba
        if (interaction.isButton() && interaction.customId === 'submit_proof') {
            // Crear modal
            const modal = new ModalBuilder()
                .setCustomId('proof_modal')
                .setTitle('Prueba de Alianza');

            const linkInput = new TextInputBuilder()
                .setCustomId('permanent_link')
                .setLabel('Link Permanente del Servidor de la Alianza')
                .setPlaceholder('Pega aquí el link permanente de invitación')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)
                .setMaxLength(200);

            const row1 = new ActionRowBuilder().addComponents(linkInput);

            modal.addComponents(row1);

            await interaction.showModal(modal);
        }

        // Manejar envío del modal
        if (interaction.isModalSubmit() && interaction.customId === 'proof_modal') {
            const permanentLink = interaction.fields.getTextInputValue('permanent_link');

            const proofs = getProofs();

            // Verificar si el usuario ya ha enviado este link
            const duplicateLink = proofs.find(p => p.userId === interaction.user.id && p.permanentLink === permanentLink);

            if (duplicateLink) {
                return await interaction.reply({
                    content: '❌ Ya has enviado este link anteriormente. No puedes enviar el mismo link dos veces.',
                    ephemeral: true,
                });
            }

            const proofData = {
                userId: interaction.user.id,
                username: interaction.user.username,
                timestamp: new Date().toISOString(),
                permanentLink,
            };

            proofs.push(proofData);
            saveProofs(proofs);

            // Enviar respuesta al usuario
            const confirmEmbed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('✅ Prueba Enviada Correctamente')
                .addFields(
                    { name: 'Link Permanente', value: permanentLink }
                )
                .setFooter({ text: 'Tu prueba ha sido registrada.' });

            await interaction.reply({
                embeds: [confirmEmbed],
                ephemeral: true,
            });

            // Enviar prueba al canal especificado
            try {
                const proofChannelId = process.env.PROOF_CHANNEL_ID;

                if (!proofChannelId) {
                    console.error('❌ PROOF_CHANNEL_ID no está configurado en .env');
                    return;
                }

                const proofChannel = await client.channels.fetch(proofChannelId);

                if (!proofChannel) {
                    console.error('❌ No se encontró el canal de pruebas');
                    return;
                }

                // Crear embed para el canal de pruebas
                const proofEmbed = new EmbedBuilder()
                    .setColor('#0099ff')
                    .setTitle('🤝 Nueva Prueba de Alianza')
                    .setAuthor({
                        name: interaction.user.username,
                        iconURL: interaction.user.displayAvatarURL({ dynamic: true }),
                    })
                    .addFields(
                        { name: '👤 Usuario', value: `<@${interaction.user.id}>`, inline: true },
                        { name: '🔗 Link Permanente', value: permanentLink, inline: false }
                    )
                    .setTimestamp()
                    .setFooter({ text: `ID de Usuario: ${interaction.user.id}` });

                await proofChannel.send({ embeds: [proofEmbed] });
            } catch (error) {
                console.error('Error al enviar prueba al canal:', error);
            }
        }
    },
};
