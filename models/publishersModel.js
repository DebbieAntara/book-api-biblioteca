const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/publishers.json');

const publishersModel = {
    readPublishers: () => {
        try {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    },

    writePublishers: (publishers) => {
        fs.writeFileSync(
            filePath,
            JSON.stringify(publishers, null, 2)
        );
    },

    findPublisherById: (id) => {
        const publishers = publishersModel.readPublishers();

        for (let i = 0; i < publishers.length; i++) {
            if (publishers[i].id === id) {
                return publishers[i];
            }
        }

        return null;
    },

    findPublisherByName: (name) => {
        const publishers = publishersModel.readPublishers();
        const cleanName = String(name || '').trim().toLowerCase();

        for (let i = 0; i < publishers.length; i++) {
            const currentName = String(publishers[i].name || '').trim().toLowerCase();

            if (currentName === cleanName) {
                return publishers[i];
            }
        }

        return null;
    }
};

module.exports = publishersModel;