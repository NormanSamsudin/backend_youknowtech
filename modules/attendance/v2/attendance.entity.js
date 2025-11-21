const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Attendance',
    tableName: 'attendance',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true,
        },
        project_id: {
            type: 'int',
        },
        total_person: {
            type: 'int',
        },
        status: {
            type: 'varchar',
        },
    },
});
