const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/books.json');

const booksModel = {
    readBooks: () => {
        try {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    },

    writeBooks: (books) => {
        fs.writeFileSync(
            filePath,
            JSON.stringify(books, null, 2)
        );
    },

    findBookById: (id) => {
        const books = booksModel.readBooks();

        for (let i = 0; i < books.length; i++) {
            if (books[i].id === id) {
                return books[i];
            }
        }

        return null;
    },

    findBooksByAuthorId: (authorId) => {
        const books = booksModel.readBooks();
        const results = [];

        for (let i = 0; i < books.length; i++) {
            if (books[i].authorId === authorId) {
                results.push(books[i]);
            }
        }

        return results;
    },

    findBooksByPublisherId: (publisherId) => {
        const books = booksModel.readBooks();
        const results = [];

        for (let i = 0; i < books.length; i++) {
            if (books[i].publisherId === publisherId) {
                results.push(books[i]);
            }
        }

        return results;
    },

    searchBooksByField: (field, value) => {
        const books = booksModel.readBooks();
        const results = [];

        const allowedFields = ['title', 'genre', 'authorId', 'publisherId'];

        if (!allowedFields.includes(field)) {
            return results;
        }

        const cleanValue = String(value || '').trim().toLowerCase();

        if (!cleanValue) {
            return results;
        }

        for (let i = 0; i < books.length; i++) {
            const currentValue = String(books[i][field] || '').trim().toLowerCase();

            if (currentValue.includes(cleanValue)) {
                results.push(books[i]);
            }
        }

        return results;
    }
};

module.exports = booksModel;