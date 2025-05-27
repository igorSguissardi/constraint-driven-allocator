#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_config_1 = require("../config/typeorm.config");
typeorm_config_1.AppDataSource.initialize()
    .then(async () => {
    console.log("Conexão com o banco de dados inicializada com sucesso!");
    try {
        const migrations = await typeorm_config_1.AppDataSource.runMigrations();
        console.log(`Foram executadas ${migrations.length} migrations:`);
        migrations.forEach(migration => {
            console.log(`- ${migration.name}`);
        });
        console.log("Migrations executadas com sucesso!");
    }
    catch (error) {
        console.error("Erro ao executar migrations:", error);
    }
    finally {
        await typeorm_config_1.AppDataSource.destroy();
        console.log("Conexão com o banco de dados encerrada.");
    }
})
    .catch(error => {
    console.error("Erro ao inicializar conexão com o banco de dados:", error);
});
//# sourceMappingURL=run-migrations.js.map