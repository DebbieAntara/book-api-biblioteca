function parseJson(jsonText) {
    try {
        return {
            data: JSON.parse(jsonText),
            error: null
        };
    } catch (error) {
        return {
            data: null,
            error: 'JSON inválido. Revisa comillas, llaves y comas'
        };
    }
}

function parseCommand(input) {
    const command = String(input || '').trim();

    if (!command) {
        return {
            type: 'ERROR',
            message: 'El comando no puede estar vacío'
        };
    }

    const upperCommand = command.toUpperCase();

    if (command === '/help') {
        return {
            type: 'HELP'
        };
    }

    if (upperCommand === 'GET BOOKS') {
        return {
            type: 'GET_BOOKS'
        };
    }

    if (upperCommand === 'GET BOOKS REPORT') {
        return {
            type: 'GET_BOOKS_REPORT'
        };
    }

    if (upperCommand === 'GET BOOKS STATS') {
        return {
            type: 'GET_BOOKS_STATS'
        };
    }

    if (upperCommand.startsWith('GET BOOK ')) {
        const id = command.slice('GET BOOK '.length).trim();

        return {
            type: 'GET_BOOK_BY_ID',
            id
        };
    }

    if (upperCommand.startsWith('ADD BOOK ')) {
        const jsonText = command.slice('ADD BOOK '.length).trim();
        const parsed = parseJson(jsonText);

        if (parsed.error) {
            return {
                type: 'ERROR',
                message: parsed.error
            };
        }

        return {
            type: 'ADD_BOOK',
            data: parsed.data
        };
    }

    if (upperCommand.startsWith('UPDATE BOOK ')) {
        const rest = command.slice('UPDATE BOOK '.length).trim();
        const jsonStartIndex = rest.indexOf('{');

        if (jsonStartIndex === -1) {
            return {
                type: 'ERROR',
                message: 'UPDATE BOOK requiere un ID y un JSON con los datos a actualizar'
            };
        }

        const id = rest.slice(0, jsonStartIndex).trim();
        const jsonText = rest.slice(jsonStartIndex).trim();

        if (!id) {
            return {
                type: 'ERROR',
                message: 'El ID del libro es obligatorio para actualizar'
            };
        }

        const parsed = parseJson(jsonText);

        if (parsed.error) {
            return {
                type: 'ERROR',
                message: parsed.error
            };
        }

        return {
            type: 'UPDATE_BOOK',
            id,
            data: parsed.data
        };
    }

    if (upperCommand.startsWith('DELETE BOOK ')) {
        const id = command.slice('DELETE BOOK '.length).trim();

        return {
            type: 'DELETE_BOOK',
            id
        };
    }

    if (upperCommand.startsWith('SEARCH BOOKS ')) {
        const rest = command.slice('SEARCH BOOKS '.length).trim();
        const firstSpaceIndex = rest.indexOf(' ');

        if (firstSpaceIndex === -1) {
            return {
                type: 'ERROR',
                message: 'SEARCH BOOKS requiere campo y valor. Ejemplo: SEARCH BOOKS title principito'
            };
        }

        const field = rest.slice(0, firstSpaceIndex).trim();
        const value = rest.slice(firstSpaceIndex + 1).trim();

        if (!field || !value) {
            return {
                type: 'ERROR',
                message: 'El campo y el valor de búsqueda son obligatorios'
            };
        }

        return {
            type: 'SEARCH_BOOKS',
            field,
            value
        };
    }

    if (upperCommand === 'GET AUTHORS') {
        return {
            type: 'GET_AUTHORS'
        };
    }

    if (upperCommand.startsWith('GET AUTHOR ')) {
        const id = command.slice('GET AUTHOR '.length).trim();

        return {
            type: 'GET_AUTHOR_BY_ID',
            id
        };
    }

    if (upperCommand.startsWith('ADD AUTHOR ')) {
        const jsonText = command.slice('ADD AUTHOR '.length).trim();
        const parsed = parseJson(jsonText);

        if (parsed.error) {
            return {
                type: 'ERROR',
                message: parsed.error
            };
        }

        return {
            type: 'ADD_AUTHOR',
            data: parsed.data
        };
    }

    if (upperCommand === 'GET PUBLISHERS') {
        return {
            type: 'GET_PUBLISHERS'
        };
    }

    if (upperCommand.startsWith('GET PUBLISHER ')) {
        const id = command.slice('GET PUBLISHER '.length).trim();

        return {
            type: 'GET_PUBLISHER_BY_ID',
            id
        };
    }

    if (upperCommand.startsWith('ADD PUBLISHER ')) {
        const jsonText = command.slice('ADD PUBLISHER '.length).trim();
        const parsed = parseJson(jsonText);

        if (parsed.error) {
            return {
                type: 'ERROR',
                message: parsed.error
            };
        }

        return {
            type: 'ADD_PUBLISHER',
            data: parsed.data
        };
    }

    return {
        type: 'ERROR',
        message: 'Comando no reconocido. Usa /help para ver comandos disponibles'
    };
}

module.exports = {
    parseCommand
};