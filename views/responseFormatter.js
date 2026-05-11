// Vista encargada de formatear las respuestas del servidor en JSON
const responseFormatter = {
    formatResponse: (response) => {
        return JSON.stringify(response, null, 2);
    }
};

// Exportamos el formateador para usarlo en server.js
module.exports = responseFormatter;