const { v4: uuidv4 } = require('uuid');

const booksModel = require('../models/booksModel');
const authorsModel = require('../models/authorsModel');
const publishersModel = require('../models/publishersModel');

const {
    validateBook,
    normalizeBook
} = require('../validators/bookValidator');

function enrichBook(book) {
    const author = authorsModel.findAuthorById(book.authorId);
    const publisher = publishersModel.findPublisherById(book.publisherId);

    return {
        ...book,
        author: author ? author.name : null,
        publisher: publisher ? publisher.name : null
    };
}

const booksController = {
    getBooks: () => {
        const books = booksModel.readBooks();

        const enrichedBooks = [];

        for (let i = 0; i < books.length; i++) {
            enrichedBooks.push(enrichBook(books[i]));
        }

        return {
            status: 'success',
            message: 'Libros encontrados correctamente',
            data: enrichedBooks
        };
    },

    getBookById: (id) => {
        const cleanId = String(id || '').trim();

        if (!cleanId) {
            return {
                status: 'error',
                message: 'El ID del libro es obligatorio'
            };
        }

        const book = booksModel.findBookById(cleanId);

        if (!book) {
            return {
                status: 'error',
                message: 'Libro no encontrado'
            };
        }

        return {
            status: 'success',
            message: 'Libro encontrado correctamente',
            data: enrichBook(book)
        };
    },

    addBook: (bookData) => {
        const validationError = validateBook(bookData);

        if (validationError) {
            return {
                status: 'error',
                message: validationError
            };
        }

        const cleanBook = normalizeBook(bookData);

        const author = authorsModel.findAuthorById(cleanBook.authorId);

        if (!author) {
            return {
                status: 'error',
                message: 'El authorId no existe en authors.json'
            };
        }

        const publisher = publishersModel.findPublisherById(cleanBook.publisherId);

        if (!publisher) {
            return {
                status: 'error',
                message: 'El publisherId no existe en publishers.json'
            };
        }

        const books = booksModel.readBooks();

        const newBook = {
            id: uuidv4(),
            ...cleanBook
        };

        books.push(newBook);

        booksModel.writeBooks(books);

        return {
            status: 'success',
            message: 'Libro agregado correctamente',
            data: enrichBook(newBook)
        };
    },

    updateBook: (id, bookData) => {
        const cleanId = String(id || '').trim();

        if (!cleanId) {
            return {
                status: 'error',
                message: 'El ID del libro es obligatorio'
            };
        }

        const books = booksModel.readBooks();

        let bookIndex = -1;

        for (let i = 0; i < books.length; i++) {
            if (books[i].id === cleanId) {
                bookIndex = i;
                break;
            }
        }

        if (bookIndex === -1) {
            return {
                status: 'error',
                message: 'Libro no encontrado'
            };
        }

        const updatedCandidate = {
            ...books[bookIndex],
            ...bookData
        };

        const validationError = validateBook(updatedCandidate);

        if (validationError) {
            return {
                status: 'error',
                message: validationError
            };
        }

        const cleanBook = normalizeBook(updatedCandidate);

        const author = authorsModel.findAuthorById(cleanBook.authorId);

        if (!author) {
            return {
                status: 'error',
                message: 'El authorId no existe en authors.json'
            };
        }

        const publisher = publishersModel.findPublisherById(cleanBook.publisherId);

        if (!publisher) {
            return {
                status: 'error',
                message: 'El publisherId no existe en publishers.json'
            };
        }

        const updatedBook = {
            id: cleanId,
            ...cleanBook
        };

        books[bookIndex] = updatedBook;

        booksModel.writeBooks(books);

        return {
            status: 'success',
            message: 'Libro actualizado correctamente',
            data: enrichBook(updatedBook)
        };
    },

    deleteBook: (id) => {
        const cleanId = String(id || '').trim();

        if (!cleanId) {
            return {
                status: 'error',
                message: 'El ID del libro es obligatorio'
            };
        }

        const books = booksModel.readBooks();

        const bookToDelete = booksModel.findBookById(cleanId);

        if (!bookToDelete) {
            return {
                status: 'error',
                message: 'Libro no encontrado'
            };
        }

        const newBooks = [];

        for (let i = 0; i < books.length; i++) {
            if (books[i].id !== cleanId) {
                newBooks.push(books[i]);
            }
        }

        booksModel.writeBooks(newBooks);

        return {
            status: 'success',
            message: 'Libro eliminado correctamente',
            data: bookToDelete
        };
    },

    searchBooks: (field, value) => {
        const cleanField = String(field || '').trim();
        const cleanValue = String(value || '').trim();

        if (!cleanField || !cleanValue) {
            return {
                status: 'error',
                message: 'El campo y el valor de búsqueda son obligatorios'
            };
        }

        const results = booksModel.searchBooksByField(cleanField, cleanValue);

        const enrichedResults = [];

        for (let i = 0; i < results.length; i++) {
            enrichedResults.push(enrichBook(results[i]));
        }

        return {
            status: 'success',
            message: 'Búsqueda realizada correctamente',
            data: enrichedResults
        };
    },

    getBooksReport: () => {
        const books = booksModel.readBooks();

        const totalBooks = books.length;

        let borrowedBooks = 0;
        const borrowedTitles = [];
        const booksByGenre = {};

        let oldestBook = null;
        let newestBook = null;

        for (let i = 0; i < books.length; i++) {
            const book = books[i];

            if (book.available === false) {
                borrowedBooks++;
                borrowedTitles.push(book.title);
            }

            const genre = String(book.genre || '').trim().toLowerCase();

            if (genre) {
                booksByGenre[genre] = (booksByGenre[genre] || 0) + 1;
            }

            if (!oldestBook || book.year < oldestBook.year) {
                oldestBook = book;
            }

            if (!newestBook || book.year > newestBook.year) {
                newestBook = book;
            }
        }

        return {
            status: 'success',
            message: 'Reporte de libros generado correctamente',
            data: {
                totalBooks,
                borrowedBooks,
                borrowedTitles,
                booksByGenre,
                oldestBook: oldestBook ? enrichBook(oldestBook) : null,
                newestBook: newestBook ? enrichBook(newestBook) : null
            }
        };
    },

    getBooksStats: () => {
        const books = booksModel.readBooks();

        if (!Array.isArray(books) || books.length === 0) {
            return {
                status: 'success',
                message: 'No hay libros para calcular estadísticas',
                data: {
                    totalBooks: 0,
                    averageYear: 0,
                    mostFrequentYear: null,
                    minYear: null,
                    maxYear: null,
                    yearDifference: 0
                }
            };
        }

        let sum = 0;
        let minYear = Infinity;
        let maxYear = -Infinity;
        const yearCount = {};

        for (let i = 0; i < books.length; i++) {
            const year = Number(books[i].year);

            if (!Number.isFinite(year)) {
                continue;
            }

            sum += year;
            minYear = Math.min(minYear, year);
            maxYear = Math.max(maxYear, year);

            const key = String(year);
            yearCount[key] = (yearCount[key] || 0) + 1;
        }

        const averageYear = Math.round((sum / books.length) * 100) / 100;

        let mostFrequentYear = null;
        let maxFrequency = -1;

        for (const key in yearCount) {
            const currentYear = Number(key);
            const currentFrequency = yearCount[key];

            if (currentFrequency > maxFrequency) {
                maxFrequency = currentFrequency;
                mostFrequentYear = currentYear;
            } else if (currentFrequency === maxFrequency) {
                mostFrequentYear = Math.min(mostFrequentYear, currentYear);
            }
        }

        const yearDifference = Math.abs(maxYear - minYear);

        return {
            status: 'success',
            message: 'Estadísticas de libros generadas correctamente',
            data: {
                totalBooks: books.length,
                averageYear,
                mostFrequentYear,
                minYear,
                maxYear,
                yearDifference
            }
        };
    }
};

module.exports = booksController;