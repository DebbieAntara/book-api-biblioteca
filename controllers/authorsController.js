const { v4: uuidv4 } = require('uuid');

const authorsModel = require('../models/authorsModel');

const {
    validateAuthor,
    normalizeAuthor
} = require('../validators/authorValidator');

const authorsController = {
    getAuthors: () => {
        const authors = authorsModel.readAuthors();

        return {
            status: 'success',
            message: 'Autores encontrados correctamente',
            data: authors
        };
    },

    getAuthorById: (id) => {
        const cleanId = String(id || '').trim();

        if (!cleanId) {
            return {
                status: 'error',
                message: 'El ID del autor es obligatorio'
            };
        }

        const author = authorsModel.findAuthorById(cleanId);

        if (!author) {
            return {
                status: 'error',
                message: 'Autor no encontrado'
            };
        }

        return {
            status: 'success',
            message: 'Autor encontrado correctamente',
            data: author
        };
    },

    addAuthor: (authorData) => {
        const validationError = validateAuthor(authorData);

        if (validationError) {
            return {
                status: 'error',
                message: validationError
            };
        }

        const cleanAuthor = normalizeAuthor(authorData);

        const existingAuthor = authorsModel.findAuthorByName(cleanAuthor.name);

        if (existingAuthor) {
            return {
                status: 'error',
                message: 'Ya existe un autor con ese nombre'
            };
        }

        const authors = authorsModel.readAuthors();

        const newAuthor = {
            id: uuidv4(),
            ...cleanAuthor
        };

        authors.push(newAuthor);

        authorsModel.writeAuthors(authors);

        return {
            status: 'success',
            message: 'Autor agregado correctamente',
            data: newAuthor
        };
    }
};

module.exports = authorsController;