import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class CreateAllTablesIfNotExist1716474680000 implements MigrationInterface {
    name = 'CreateAllTablesIfNotExist1716474680000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const requestAreasExists = await queryRunner.hasTable('request_areas');
        if (!requestAreasExists) {
            await queryRunner.createTable(new Table({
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

        // Verificar e criar tabela users se não existir
        const usersExists = await queryRunner.hasTable('users');
        if (!usersExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para request_area
            await queryRunner.createForeignKey('users', new TableForeignKey({
                columnNames: ['request_area'],
                referencedColumnNames: ['id'],
                referencedTableName: 'request_areas',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela engines se não existir
        const enginesExists = await queryRunner.hasTable('engines');
        if (!enginesExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para user_id
            await queryRunner.createForeignKey('engines', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela displacements se não existir
        const displacementsExists = await queryRunner.hasTable('displacements');
        if (!displacementsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para user_id
            await queryRunner.createForeignKey('displacements', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela powers se não existir
        const powersExists = await queryRunner.hasTable('powers');
        if (!powersExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para user_id
            await queryRunner.createForeignKey('powers', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela exchanges se não existir
        const exchangesExists = await queryRunner.hasTable('exchanges');
        if (!exchangesExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para user_id
            await queryRunner.createForeignKey('exchanges', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela emissions se não existir
        const emissionsExists = await queryRunner.hasTable('emissions');
        if (!emissionsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para user_id
            await queryRunner.createForeignKey('emissions', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela projects se não existir
        const projectsExists = await queryRunner.hasTable('projects');
        if (!projectsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign key para user_id
            await queryRunner.createForeignKey('projects', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela tests se não existir
        const testsExists = await queryRunner.hasTable('tests');
        if (!testsExists) {
            await queryRunner.createTable(new Table({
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

        // Verificar e criar tabela cars se não existir
        const carsExists = await queryRunner.hasTable('cars');
        if (!carsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys para car
            await queryRunner.createForeignKey('cars', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('cars', new TableForeignKey({
                columnNames: ['engine_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'engines',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('cars', new TableForeignKey({
                columnNames: ['displacement_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'displacements',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('cars', new TableForeignKey({
                columnNames: ['power_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'powers',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('cars', new TableForeignKey({
                columnNames: ['exchange_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'exchanges',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('cars', new TableForeignKey({
                columnNames: ['emission_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'emissions',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela tests_car se não existir
        const testsCarExists = await queryRunner.hasTable('tests_car');
        if (!testsCarExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('tests_car', new TableForeignKey({
                columnNames: ['car_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'cars',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('tests_car', new TableForeignKey({
                columnNames: ['test_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'tests',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabela requests se não existir
        const requestsExists = await queryRunner.hasTable('requests');
        if (!requestsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['test_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'tests',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['engine_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'engines',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['displacement_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'displacements',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['power_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'powers',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['exchange_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'exchanges',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['emission_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'emissions',
                onDelete: 'SET NULL'
            }));

            await queryRunner.createForeignKey('requests', new TableForeignKey({
                columnNames: ['user_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'users',
                onDelete: 'SET NULL'
            }));
        }

        // Verificar e criar tabelas de relacionamento entre projects e componentes
        // Tabela projects_engines
        const projectsEnginesExists = await queryRunner.hasTable('projects_engines');
        if (!projectsEnginesExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('projects_engines', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));

            await queryRunner.createForeignKey('projects_engines', new TableForeignKey({
                columnNames: ['engine_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'engines',
                onDelete: 'CASCADE'
            }));
        }

        // Tabela projects_displacements
        const projectsDisplacementsExists = await queryRunner.hasTable('projects_displacements');
        if (!projectsDisplacementsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('projects_displacements', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));

            await queryRunner.createForeignKey('projects_displacements', new TableForeignKey({
                columnNames: ['displacement_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'displacements',
                onDelete: 'CASCADE'
            }));
        }

        // Tabela projects_powers
        const projectsPowersExists = await queryRunner.hasTable('projects_powers');
        if (!projectsPowersExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('projects_powers', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));

            await queryRunner.createForeignKey('projects_powers', new TableForeignKey({
                columnNames: ['power_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'powers',
                onDelete: 'CASCADE'
            }));
        }

        // Tabela projects_exchanges
        const projectsExchangesExists = await queryRunner.hasTable('projects_exchanges');
        if (!projectsExchangesExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('projects_exchanges', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));

            await queryRunner.createForeignKey('projects_exchanges', new TableForeignKey({
                columnNames: ['exchange_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'exchanges',
                onDelete: 'CASCADE'
            }));
        }

        // Tabela projects_emissions
        const projectsEmissionsExists = await queryRunner.hasTable('projects_emissions');
        if (!projectsEmissionsExists) {
            await queryRunner.createTable(new Table({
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

            // Adicionar foreign keys
            await queryRunner.createForeignKey('projects_emissions', new TableForeignKey({
                columnNames: ['project_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'projects',
                onDelete: 'CASCADE'
            }));

            await queryRunner.createForeignKey('projects_emissions', new TableForeignKey({
                columnNames: ['emission_id'],
                referencedColumnNames: ['id'],
                referencedTableName: 'emissions',
                onDelete: 'CASCADE'
            }));
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Esta migration apenas cria tabelas que não existem, então não é necessário
        // fazer nada específico no down, pois se executarmos o revert, não queremos
        // remover as tabelas que já existiam
    }
}
