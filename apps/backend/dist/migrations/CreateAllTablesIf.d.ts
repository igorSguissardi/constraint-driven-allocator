import { MigrationInterface, QueryRunner } from "typeorm";
export declare class CreateAllTablesIfNotExist1716474680000 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
