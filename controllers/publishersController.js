const { v4: uuidv4 } = require('uuid');

const publishersModel = require('../models/publishersModel');

const {
    validatePublisher,
    normalizePublisher
} = require('../validators/publisherValidator');

const publishersController = {
    getPublishers: () => {
        const publishers = publishersModel.readPublishers();

        return {
            status: 'success',
            message: 'Editoriales encontradas correctamente',
            data: publishers
        };
    },

    getPublisherById: (id) => {
        const cleanId = String(id || '').trim();

        if (!cleanId) {
            return {
                status: 'error',
                message: 'El ID de la editorial es obligatorio'
            };
        }

        const publisher = publishersModel.findPublisherById(cleanId);

        if (!publisher) {
            return {
                status: 'error',
                message: 'Editorial no encontrada'
            };
        }

        return {
            status: 'success',
            message: 'Editorial encontrada correctamente',
            data: publisher
        };
    },

    addPublisher: (publisherData) => {
        const validationError = validatePublisher(publisherData);

        if (validationError) {
            return {
                status: 'error',
                message: validationError
            };
        }

        const cleanPublisher = normalizePublisher(publisherData);

        const existingPublisher =
            publishersModel.findPublisherByName(cleanPublisher.name);

        if (existingPublisher) {
            return {
                status: 'error',
                message: 'Ya existe una editorial con ese nombre'
            };
        }

        const publishers = publishersModel.readPublishers();

        const newPublisher = {
            id: uuidv4(),
            ...cleanPublisher
        };

        publishers.push(newPublisher);

        publishersModel.writePublishers(publishers);

        return {
            status: 'success',
            message: 'Editorial agregada correctamente',
            data: newPublisher
        };
    }
};

module.exports = publishersController;