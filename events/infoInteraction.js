const { EmbedBuilder } = require('discord.js');

module.exports = {
    execute: async (interaction, client) => {
        if (!interaction.isStringSelectMenu() || interaction.customId !== 'info_menu') return;

        const value = interaction.values[0];
        let embed;

        switch (value) {
            case 'info_payment':
                embed = new EmbedBuilder()
                    .setTitle('💳 Métodos de Pago')
                    .setColor('#2b2d31')
                    .setDescription('En **Fonyx** aceptamos los siguientes métodos:\n\n┆ <:paypal:1464707065392922730> **PayPal**\n┆ <:litecoin:1464706487006925068> **Litecoin (LTC)**\n┆ <:bitcoin:1464706562487484508> **Bitcoin (BTC)**\n\nTodos los pagos se realizan **previo acuerdo** y con **confirmación directa** del equipo.\nEl servicio inicia una vez validado el pago según lo establecido.\n\nPara coordinar un pago, abre un ticket o contacta a un miembro del staff.');
                break;
            case 'info_social':
                embed = new EmbedBuilder()
                    .setTitle('🌐 Redes Sociales')
                    .setColor('#2b2d31')
                    .setDescription('Sigue a **Fonyx Services** en nuestras redes sociales para estar al tanto de novedades, ofertas y más:\n\n┆ 🌍 **Sitio Web:** [www.fonyxservices.xyz](https://www.fonyxservices.com)\n┆ 🐦 **Twitter:** Proximamente...\n┆ 📘 **Facebook:** Proximamente...\n┆ 📸 **Instagram:** [@fonyxservices](https://instagram.com/fonyx.services)\n\n¡Síguenos y mantente conectado!\n\nRecuerda que todas las comunicaciones oficiales se realizan a través de estos canales.');
                break;
            case 'info_guide':
                embed = new EmbedBuilder()
                    .setTitle('🧭 Guía de inicio')
                    .setColor('#00ff99')
                    .setDescription('1. Lee las reglas.\n2. Preséntate en #presentaciones.\n3. Revisa los canales de información y ofertas.\n4. Usa los comandos para abrir tickets o solicitar servicios.')
                    .setFooter({ text: 'Empieza explorando los canales principales' });
                break;
            case 'info_faq':
                embed = new EmbedBuilder()
                    .setTitle('❓ Preguntas frecuentes')
                    .setColor('#9966ff')
                    .setDescription('Q: ¿Cómo compro un servicio?\nA: Abre un ticket en el panel de soporte.\n\nQ: ¿Dónde reporto abuso?\nA: Contacta al staff o usa el comando de reportes.')
                    .setFooter({ text: '¿No encuentras tu respuesta? Abre un ticket' });
                break;
            case 'info_contact':
                embed = new EmbedBuilder()
                    .setTitle('✉️ Contacto / Soporte')
                    .setColor('#ff6699')
                    .setDescription('Para soporte directo abre un ticket desde el panel.\nPara cuestiones administrativas contacta a los administradores por mensaje privado.')
                    .setFooter({ text: 'El staff suele responder en las primeras 24 horas' });
                break;
            default:
                embed = new EmbedBuilder().setTitle('Información').setDescription('Opción no reconocida.');
        }

        try {
            await interaction.reply({ embeds: [embed], ephemeral: true });
        } catch (error) {
            console.error('Error en infoInteraction:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: '❌ Hubo un error al obtener la información.', ephemeral: true });
            }
        }
    }
};
