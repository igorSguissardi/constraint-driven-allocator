"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const path_1 = require("path");
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: 'dpg-d0meb1be5dus738etvsg-a.oregon-postgres.render.com',
    port: 5432,
    username: 'db_volks_project_user',
    password: 'BFIGQf2MT5FT5hxxafLhm5b31XNqK0SJ',
    database: 'db_volks_project',
    synchronize: false,
    logging: true,
    entities: [(0, path_1.join)(__dirname, '../models/entities/*.{ts,js}')],
    migrations: [(0, path_1.join)(__dirname, '../migrations/*.{ts,js}')],
    migrationsTableName: 'typeorm_migrations',
    ssl: {
        rejectUnauthorized: false
    }
});
//# sourceMappingURL=typeorm.config.js.map