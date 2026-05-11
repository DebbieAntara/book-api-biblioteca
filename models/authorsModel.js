const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/authors.json');

const authorsModel = {
    readAuthors: () => {
        try {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    },

    writeAuthors: (authors) => {
        fs.writeFileSync(
            filePath,
            JSON.stringify(authors, null, 2)
        );
    },

    findAuthorById: (id) => {
        const authors = authorsModel.readAuthors();

        for (let i = 0; i < authors.length; i++) {
            if (authors[i].id === id) {
                return authors[i];
            }
        }

        return null;
    },

    findAuthorByName: (name) => {
        const authors = authorsModel.readAuthors();
        const cleanName = String(name || '').trim().toLowerCase();

        for (let i = 0; i < authors.length; i++) {
            const currentName = String(authors[i].name || '').trim().toLowerCase();

            if (currentName === cleanName) {
                return authors[i];
            }
        }

        return null;
    }
};

module.exports = authorsModel;