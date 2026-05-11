function validateAuthor(author) {
    if (!author || typeof author !== 'object') {
        return 'Los datos del autor son obligatorios';
    }

    if (!author.name || typeof author.name !== 'string') {
        return 'El nombre del autor es obligatorio y debe ser texto';
    }

    if (author.name.trim().length === 0) {
        return 'El nombre del autor no puede estar vacío';
    }

    if (!author.nationality || typeof author.nationality !== 'string') {
        return 'La nacionalidad del autor es obligatoria y debe ser texto';
    }

    if (author.nationality.trim().length === 0) {
        return 'La nacionalidad del autor no puede estar vacía';
    }

    return null;
}

function normalizeAuthor(author) {
    return {
        name: author.name.trim(),
        nationality: author.nationality.trim()
    };
}

module.exports = {
    validateAuthor,
    normalizeAuthor
};