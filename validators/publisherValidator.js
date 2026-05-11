function validatePublisher(publisher) {
    if (!publisher || typeof publisher !== 'object') {
        return 'Los datos de la editorial son obligatorios';
    }

    if (!publisher.name || typeof publisher.name !== 'string') {
        return 'El nombre de la editorial es obligatorio y debe ser texto';
    }

    if (publisher.name.trim().length === 0) {
        return 'El nombre de la editorial no puede estar vacío';
    }

    if (!publisher.country || typeof publisher.country !== 'string') {
        return 'El país de la editorial es obligatorio y debe ser texto';
    }

    if (publisher.country.trim().length === 0) {
        return 'El país de la editorial no puede estar vacío';
    }

    return null;
}

function normalizePublisher(publisher) {
    return {
        name: publisher.name.trim(),
        country: publisher.country.trim()
    };
}

module.exports = {
    validatePublisher,
    normalizePublisher
};