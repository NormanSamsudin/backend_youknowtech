const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Song',
    tableName: 'song',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true,
        },
        url_link: {
            type: 'varchar',
        },
        name: {
            type: 'varchar',
        },
        theme: {
            type: 'varchar',
        },
    },
});
