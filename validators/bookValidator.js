function validateBook(book) {
    if (!book || typeof book !== 'object') {
        return 'Los datos del libro son obligatorios';
    }

    if (!book.title || typeof book.title !== 'string') {
        return 'El título del libro es obligatorio y debe ser texto';
    }

    if (book.title.trim().length === 0) {
        return 'El título del libro no puede estar vacío';
    }

    if (!book.authorId || typeof book.authorId !== 'string') {
        return 'El authorId es obligatorio y debe ser texto';
    }

    if (book.authorId.trim().length === 0) {
        return 'El authorId no puede estar vacío';
    }

    if (!book.publisherId || typeof book.publisherId !== 'string') {
        return 'El publisherId es obligatorio y debe ser texto';
    }

    if (book.publisherId.trim().length === 0) {
        return 'El publisherId no puede estar vacío';
    }

    if (book.year === undefined || book.year === null) {
        return 'El año del libro es obligatorio';
    }

    const year = Number(book.year);
    const currentYear = new Date().getFullYear();

    if (!Number.isInteger(year)) {
        return 'El año del libro debe ser un número entero';
    }

    if (year < 1500 || year > currentYear) {
        return `El año del libro debe estar entre 1500 y ${currentYear}`;
    }

    if (!book.genre || typeof book.genre !== 'string') {
        return 'El género del libro es obligatorio y debe ser texto';
    }

    if (book.genre.trim().length === 0) {
        return 'El género del libro no puede estar vacío';
    }

    if (book.available !== undefined && typeof book.available !== 'boolean') {
        return 'El campo available debe ser booleano: true o false';
    }

    return null;
}

function normalizeBook(book) {
    return {
        title: book.title.trim(),
        authorId: book.authorId.trim(),
        publisherId: book.publisherId.trim(),
        year: Number(book.year),
        genre: book.genre.trim().toLowerCase(),
        available: book.available === undefined ? true : book.available
    };
}

module.exports = {
    validateBook,
    normalizeBook
};