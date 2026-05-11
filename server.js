const net = require('net');

const { parseCommand } = require('./utils/commandParser');
const responseFormatter = require('./views/responseFormatter');

const booksController = require('./controllers/booksController');
const authorsController = require('./controllers/authorsController');
const publishersController = require('./controllers/publishersController');

const PORT = 8080;


function getHelpResponse() {
    return {
        status: 'success',
        message: 'Comandos disponibles',
        data: [
            'GET BOOKS',
            'GET BOOK <id>',
            'ADD BOOK {"title":"1984","authorId":"author-005","publisherId":"publisher-005","year":1949,"genre":"ciencia ficción"}',
            'UPDATE BOOK <id> {"year":1950}',
            'DELETE BOOK <id>',
            'SEARCH BOOKS title <texto>',
            'SEARCH BOOKS genre <texto>',
            'SEARCH BOOKS authorId <id>',
            'SEARCH BOOKS publisherId <id>',
            'GET BOOKS REPORT',
            'GET BOOKS STATS',
            'GET AUTHORS',
            'GET AUTHOR <id>',
            'ADD AUTHOR {"name":"Mario Vargas Llosa","nationality":"Peruana"}',
            'GET PUBLISHERS',
            'GET PUBLISHER <id>',
            'ADD PUBLISHER {"name":"Planeta","country":"España"}',
            '/help'
        ]
    };
}

function handleCommand(commandText) {
    const parsedCommand = parseCommand(commandText);

    switch (parsedCommand.type) {
        case 'HELP':
            return getHelpResponse();

        case 'GET_BOOKS':
            return booksController.getBooks();

        case 'GET_BOOK_BY_ID':
            return booksController.getBookById(parsedCommand.id);

        case 'ADD_BOOK':
            return booksController.addBook(parsedCommand.data);

        case 'UPDATE_BOOK':
            return booksController.updateBook(
                parsedCommand.id,
                parsedCommand.data
            );

        case 'DELETE_BOOK':
            return booksController.deleteBook(parsedCommand.id);

        case 'SEARCH_BOOKS':
            return booksController.searchBooks(
                parsedCommand.field,
                parsedCommand.value
            );

        case 'GET_BOOKS_REPORT':
            return booksController.getBooksReport();

        case 'GET_BOOKS_STATS':
            return booksController.getBooksStats();

        case 'GET_AUTHORS':
            return authorsController.getAuthors();

        case 'GET_AUTHOR_BY_ID':
            return authorsController.getAuthorById(parsedCommand.id);

        case 'ADD_AUTHOR':
            return authorsController.addAuthor(parsedCommand.data);

        case 'GET_PUBLISHERS':
            return publishersController.getPublishers();

        case 'GET_PUBLISHER_BY_ID':
            return publishersController.getPublisherById(parsedCommand.id);

        case 'ADD_PUBLISHER':
            return publishersController.addPublisher(parsedCommand.data);

        case 'ERROR':
            return {
                status: 'error',
                message: parsedCommand.message
            };

        default:
            return {
                status: 'error',
                message: 'Comando no reconocido'
            };
    }
}

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    socket.write(
        responseFormatter.formatResponse({
            status: 'success',
            message: 'Conectado a Book API TCP. Escribe /help para ver comandos.'
        }) + '\n'
    );

    socket.on('data', (data) => {
        const commandText = data.toString().trim();

        console.log('Comando recibido:', commandText);

        try {
            const response = handleCommand(commandText);

            socket.write(
                responseFormatter.formatResponse(response) + '\n'
            );
        } catch (error) {
            const errorResponse = {
                status: 'error',
                message: 'Error interno del servidor',
                detail: error.message
            };

            socket.write(
                responseFormatter.formatResponse(errorResponse) + '\n'
            );
        }
    });

    socket.on('end', () => {
        console.log('Cliente desconectado');
    });

    socket.on('error', (error) => {
        console.log('Error en socket:', error.message);
    });
});



server.listen(PORT, () => {
    console.log(`Servidor TCP escuchando en el puerto ${PORT}`);
});