"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateAllTablesIfNotExist1716474680000 = void 0;
const typeorm_1 = require("typeorm");
class CreateAllTablesIfNotExist1716474680000 {
    name = 'CreateAllTablesIfNotExist1716474680000';
    async up(queryRunner) {
        const requestAreasExists = await queryRunner.hasTable('request_areas');
        if (!requestAreasExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'request_areas',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
        }
        const usersExists = await queryRunner.hasTable('users');
        if (!usersExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'users',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'email',
                        type: 'varchar',
                        isNullable: true,
                        isUnique: true
                    },
                    {
                        name: 'password',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'role',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'request_area',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('users', new typeorm_1.TableForeignKey({
                columnNames: ['request_area'],
                referencedColumnNames: ['id'],
                referencedTableName: 'request_areas',
                onDelete: 'SET NULL'
            }));
        }
        const enginesExists = await queryRunner.hasTable('engines');
        if (!enginesExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'engines',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('engines', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const displacementsExists = await queryRunner.hasTable('displacements');
        if (!displacementsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'displacements',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('displacements', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const powersExists = await queryRunner.hasTable('powers');
        if (!powersExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'powers',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('powers', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const exchangesExists = await queryRunner.hasTable('exchanges');
        if (!exchangesExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'exchanges',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('exchanges', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const emissionsExists = await queryRunner.hasTable('emissions');
        if (!emissionsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'emissions',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('emissions', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const projectsExists = await queryRunner.hasTable('projects');
        if (!projectsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'projects',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'model',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'start_investigation_time',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'end_investigation_time',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'phases_time',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'local',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('projects', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const testsExists = await queryRunner.hasTable('tests');
        if (!testsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'tests',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'status',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
        }
        const carsExists = await queryRunner.hasTable('cars');
        if (!carsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'cars',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'phase',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'classification',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'engine_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'displacement_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'power_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'exchange_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'emission_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'qtd',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('cars', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('cars', new typeorm_1.TableForeignKey({
                columnNames: ['engine_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'engines',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('cars', new typeorm_1.TableForeignKey({
                columnNames: ['displacement_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'displacements',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('cars', new typeorm_1.TableForeignKey({
                columnNames: ['power_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'powers',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('cars', new typeorm_1.TableForeignKey({
                columnNames: ['exchange_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'exchanges',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('cars', new typeorm_1.TableForeignKey({
                columnNames: ['emission_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'emissions',
                onDelete: 'SET NULL'
            }));
        }
        const testsCarExists = await queryRunner.hasTable('tests_car');
        if (!testsCarExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'tests_car',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'car_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'test_id',
                        type: 'int',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('tests_car', new typeorm_1.TableForeignKey({
                columnNames: ['car_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'cars',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('tests_car', new typeorm_1.TableForeignKey({
                columnNames: ['test_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'tests',
                onDelete: 'SET NULL'
            }));
        }
        const requestsExists = await queryRunner.hasTable('requests');
        if (!requestsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'requests',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'test_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'description',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'working_days',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'phase',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'classification',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'carbody',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'local',
                        type: 'varchar',
                        isNullable: true
                    },
                    {
                        name: 'engine_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'displacement_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'power_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'exchange_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'emission_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'user_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'destructive',
                        type: 'boolean',
                        isNullable: true
                    },
                    {
                        name: 'created_at',
                        type: 'timestamp',
                        isNullable: true
                    },
                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['test_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'tests',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['engine_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'engines',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['displacement_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'displacements',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['power_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'powers',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['exchange_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'exchanges',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['emission_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'emissions',
                onDelete: 'SET NULL'
            }));
            await queryRunner.createForeignKey('requests', new typeorm_1.TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }
        const projectsEnginesExists = await queryRunner.hasTable('projects_engines');
        if (!projectsEnginesExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'projects_engines',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'engine_id',
                        type: 'int',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('projects_engines', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));
            await queryRunner.createForeignKey('projects_engines', new typeorm_1.TableForeignKey({
                columnNames: ['engine_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'engines',
                onDelete: 'CASCADE'
            }));
        }
        const projectsDisplacementsExists = await queryRunner.hasTable('projects_displacements');
        if (!projectsDisplacementsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'projects_displacements',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'displacement_id',
                        type: 'int',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('projects_displacements', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));
            await queryRunner.createForeignKey('projects_displacements', new typeorm_1.TableForeignKey({
                columnNames: ['displacement_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'displacements',
                onDelete: 'CASCADE'
            }));
        }
        const projectsPowersExists = await queryRunner.hasTable('projects_powers');
        if (!projectsPowersExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'projects_powers',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'power_id',
                        type: 'int',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('projects_powers', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));
            await queryRunner.createForeignKey('projects_powers', new typeorm_1.TableForeignKey({
                columnNames: ['power_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'powers',
                onDelete: 'CASCADE'
            }));
        }
        const projectsExchangesExists = await queryRunner.hasTable('projects_exchanges');
        if (!projectsExchangesExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'projects_exchanges',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'exchange_id',
                        type: 'int',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('projects_exchanges', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));
            await queryRunner.createForeignKey('projects_exchanges', new typeorm_1.TableForeignKey({
                columnNames: ['exchange_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'exchanges',
                onDelete: 'CASCADE'
            }));
        }
        const projectsEmissionsExists = await queryRunner.hasTable('projects_emissions');
        if (!projectsEmissionsExists) {
            await queryRunner.createTable(new typeorm_1.Table({
                name: 'projects_emissions',
                columns: [
                    {
                        name: 'id',
                        type: 'int',
                        isPrimary: true,
                        isGenerated: true,
                        generationStrategy: 'increment'
                    },
                    {
                        name: 'project_id',
                        type: 'int',
                        isNullable: true
                    },
                    {
                        name: 'emission_id',
                        type: 'int',
                        isNullable: true
                    }
                ]
            }), true);
            await queryRunner.createForeignKey('projects_emissions', new typeorm_1.TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));
            await queryRunner.createForeignKey('projects_emissions', new typeorm_1.TableForeignKey({
                columnNames: ['emission_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'emissions',
                onDelete: 'CASCADE'
            }));
        }
    }
    async down(queryRunner) {
    }
}
exports.CreateAllTablesIfNotExist1716474680000 = CreateAllTablesIfNotExist1716474680000;
//# sourceMappingURL=1716474680000-CreateAllTablesIfNotExist.js.map