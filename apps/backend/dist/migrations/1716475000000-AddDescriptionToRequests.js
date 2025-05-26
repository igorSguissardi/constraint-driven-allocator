"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddDescriptionToRequests1716475000000 = void 0;
class AddDescriptionToRequests1716475000000 {
    name = 'AddDescriptionToRequests1716475000000';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "requests" ADD "description" text`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "requests" DROP COLUMN "description"`);
    }
}
exports.AddDescriptionToRequests1716475000000 = AddDescriptionToRequests1716475000000;
//# sourceMappingURL=1716475000000-AddDescriptionToRequests.js.map