const { DataSource } = require('typeorm');
require('dotenv').config();

const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: false, // Set to true only for dev to auto-create tables, but better to use migrations or existing schema
    logging: false,
    entities: [
        "modules/**/v2/*.entity.js"
    ],
    subscribers: [],
    migrations: [],
});

module.exports = AppDataSource;
