const { EmbedBuilder } = require('discord.js');

module.exports = {
    execute: async (interaction, client) => {
        if (!interaction.isStringSelectMenu() || interaction.customId !== 'services_menu') return;

        const value = interaction.values[0];
        let embed;

        switch (value) {
            case 'service_members':
                embed = new EmbedBuilder()
                    .setTitle('👥 Miembros de Discord')
                    .setColor('#2b2d31')
                    .setDescription('¿Quieres hacer crecer tu comunidad rápido y de forma efectiva?\n¡Tenemos **miembros listos para ingresar**!\n\n**Precios:**\n┆ <:bitcoin:1464706562487484508> **BTC / LTC — $1.00** (100 miembros)\n┆ <:paypal:1464707065392922730> **PayPal — $2.00** (100 miembros)\n\nPara comprar o consultar disponibilidad, **abre un ticket** con nuestro equipo.');
                break;
            case 'service_webdev':
                embed = new EmbedBuilder()
                    .setTitle('🌐 Desarrollo Web')
                    .setColor('#2b2d31')
                    .setDescription('Desarrollamos sitios web personalizados, optimizados y modernos.\n\n**Servicios incluidos:**\n┆ Diseño responsivo\n┆ Integración de funcionalidades avanzadas\n┆ Optimización SEO\n┆ Soporte técnico post-venta\n\n**Precios:**\n┆ **Web Basica:** Desde $3\n┆ **Web Avanzada:** Desde $10\n\nPara más información o para solicitar un desarrollo web, **abre un ticket** con tus requerimientos.');
                break;
            case 'service_bots':
                embed = new EmbedBuilder()
                    .setTitle('🤖 Bots de Discord')
                    .setColor('#2b2d31')
                    .setDescription('Ofrecemos creación y personalización de bots para Discord según tus necesidades.\n\n**Características:**\n┆ Comandos personalizados\n┆ Moderación automática\n┆ Integraciones con APIs externas\n┆ Soporte y mantenimiento\n\n**Precios:**\n┆ **Bot Básico:** Desde $3\n┆ **Bot Avanzado:** Desde $10\n\nPara solicitar un bot o más detalles, **abre un ticket** con nuestro equipo.');
                break;
            case 'service_servers':
                embed = new EmbedBuilder()
                    .setTitle('🖥️ Servidores de Discord')
                    .setColor('#2b2d31')
                    .setDescription('Creamos y configuramos servidores de Discord adaptados a tus necesidades.\n\n**Servicios incluidos:**\n┆ Configuración de roles y permisos\n┆ Canales personalizados\n┆ Bots integrados\n┆ Soporte continuo\n\n**Precios:**\n┆ **Servidor Básico:** Desde $3\n┆ **Servidor Completo:** Desde $10\n\nPara más información o para solicitar un servidor, **abre un ticket** con tus requerimientos.');
                break;
            case 'service_texttemplates':
                embed = new EmbedBuilder()
                    .setTitle('📄 Plantillas de Texto')
                    .setColor('#2b2d31')
                    .setDescription('Ofrecemos plantillas de texto personalizadas para diversas necesidades, desde descripciones hasta mensajes promocionales.\n\n**Características:**\n┆ Textos optimizados para SEO\n┆ Adaptados a tu audiencia\n┆ Revisión y ajustes incluidos\n\n**Precios:**\n┆ **Plantilla Básica:** Desde $1\n┆ **Plantilla Premium:** Desde $3\n\nPara solicitar una plantilla o más detalles, **abre un ticket** con nuestro equipo.');
                break;
            default:
                embed = new EmbedBuilder().setTitle('Servicios').setDescription('Opción no reconocida.');
        }

        try {
            await interaction.reply({ embeds: [embed], ephemeral: true });
        } catch (error) {
            console.error('Error en servicesInteraction:', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: '❌ Hubo un error al obtener la información del servicio.', ephemeral: true });
            }
        }
    }
};
