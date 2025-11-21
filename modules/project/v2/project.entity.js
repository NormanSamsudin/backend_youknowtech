const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
    name: 'Project',
    tableName: 'project_wedding',
    columns: {
        id: {
            primary: true,
            type: 'int',
            generated: true,
        },
        project_name: { type: 'varchar', nullable: true },
        contact_name_1: { type: 'varchar', nullable: true },
        contact_name_2: { type: 'varchar', nullable: true },
        contact_name_3: { type: 'varchar', nullable: true },
        location: { type: 'varchar', nullable: true },
        contact_number_1: { type: 'varchar', nullable: true },
        contact_number_2: { type: 'varchar', nullable: true },
        bg_image_url_1: { type: 'varchar', nullable: true },
        bg_image_url_2: { type: 'varchar', nullable: true },
        start_date: { type: 'timestamp', nullable: true },
        father_name: { type: 'varchar', nullable: true },
        mother_name: { type: 'varchar', nullable: true },
        bride_name: { type: 'varchar', nullable: true },
        groom_name: { type: 'varchar', nullable: true },
        map_embeded_link: { type: 'text', nullable: true },
        google_map_direction: { type: 'text', nullable: true },
        waze_direction: { type: 'text', nullable: true },
    },
});
