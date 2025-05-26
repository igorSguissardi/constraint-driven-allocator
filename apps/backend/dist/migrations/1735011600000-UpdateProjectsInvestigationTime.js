"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProjectsInvestigationTime1735011600000 = void 0;
class UpdateProjectsInvestigationTime1735011600000 {
    name = 'UpdateProjectsInvestigationTime1735011600000';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "projects" ADD "start_investigation_time" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "projects" ADD "end_investigation_time" TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "projects" DROP COLUMN "investigation_time"`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "Projects" ADD "investigationTime" varchar`);
        await queryRunner.query(`
            UPDATE "Projects" 
            SET "investigationTime" = '6 meses'
            WHERE "startInvestigationTime" IS NOT NULL AND "endInvestigationTime" IS NOT NULL
        `);
        await queryRunner.query(`ALTER TABLE "Projects" DROP COLUMN "endInvestigationTime"`);
        await queryRunner.query(`ALTER TABLE "Projects" DROP COLUMN "startInvestigationTime"`);
    }
}
exports.UpdateProjectsInvestigationTime1735011600000 = UpdateProjectsInvestigationTime1735011600000;
//# sourceMappingURL=1735011600000-UpdateProjectsInvestigationTime.js.map