const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../logs');

// Crear directorio de logs si no existe
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

const logger = {
    log: (message) => {
        const timestamp = new Date().toLocaleString();
        const logMessage = `[${timestamp}] ${message}`;
        console.log(logMessage);
        fs.appendFileSync(path.join(logsDir, 'bot.log'), logMessage + '\n');
    },
    error: (error) => {
        const timestamp = new Date().toLocaleString();
        const errorMessage = `[${timestamp}] ERROR: ${error.message || error}`;
        console.error(errorMessage);
        fs.appendFileSync(path.join(logsDir, 'error.log'), errorMessage + '\n');
    },
};

module.exports = logger;
