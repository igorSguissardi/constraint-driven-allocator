"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const Users_1 = require("../models/entities/Users");
const RequestAreas_1 = require("../models/entities/RequestAreas");
let UsersService = class UsersService {
    usersRepository;
    requestAreasRepository;
    constructor(usersRepository, requestAreasRepository) {
        this.usersRepository = usersRepository;
        this.requestAreasRepository = requestAreasRepository;
    }
    async findAll() {
        console.log('Buscando todos os usuários ativos');
        return this.usersRepository.find({
            where: { active: true },
            relations: ['requestArea']
        });
    }
    async findById(id) {
        console.log(`Buscando usuário por ID: ${id}`);
        return this.usersRepository.findOne({
            where: { id, active: true },
            relations: ['requestArea']
        });
    }
    async findByEmail(email) {
        console.log(`Buscando usuário por email: ${email}`);
        return this.usersRepository.findOne({
            where: { email, active: true },
            relations: ['requestArea']
        });
    }
    async create(userData) {
        console.log('Criando usuário no serviço');
        if (!userData.createdAt) {
            userData.createdAt = new Date();
        }
        const user = new Users_1.Users();
        user.email = userData.email;
        user.password = userData.password;
        user.name = userData.name || '';
        user.role = userData.role || 3;
        user.createdAt = userData.createdAt;
        user.active = true;
        if (userData.requestArea) {
            if (typeof userData.requestArea === 'number') {
                user.requestArea = { id: userData.requestArea };
            }
            else if (typeof userData.requestArea === 'object' && userData.requestArea.id) {
                user.requestArea = { id: userData.requestArea.id };
            }
        }
        const savedUser = await this.usersRepository.save(user);
        console.log('Usuário criado com sucesso:', savedUser.id);
        return savedUser;
    }
    async update(id, updateData) {
        console.log(`Atualizando usuário ${id} no serviço`);
        const user = await this.usersRepository.findOne({ where: { id, active: true } });
        if (!user) {
            console.log(`Usuário ${id} não encontrado ou inativo`);
            return null;
        }
        if (updateData.name !== undefined)
            user.name = updateData.name;
        if (updateData.email !== undefined)
            user.email = updateData.email;
        if (updateData.password !== undefined)
            user.password = updateData.password;
        if (updateData.role !== undefined)
            user.role = updateData.role;
        if (updateData.requestArea !== undefined) {
            if (typeof updateData.requestArea === 'number') {
                user.requestArea = { id: updateData.requestArea };
            }
            else if (typeof updateData.requestArea === 'object' && updateData.requestArea.id) {
                user.requestArea = { id: updateData.requestArea.id };
            }
            else {
                user.requestArea = undefined;
            }
        }
        const updatedUser = await this.usersRepository.save(user);
        console.log(`Usuário ${id} atualizado com sucesso`);
        return updatedUser;
    }
    async remove(id) {
        console.log(`Desativando usuário ${id} no serviço (soft delete)`);
        const user = await this.usersRepository.findOne({
            where: { id, active: true }
        });
        if (!user) {
            console.log(`Usuário ${id} não encontrado ou já inativo`);
            return null;
        }
        user.active = false;
        await this.usersRepository.save(user);
        console.log(`Usuário ${id} desativado com sucesso`);
        return { message: `Usuário ${id} desativado com sucesso` };
    }
    async findInactive() {
        console.log('Buscando usuários inativos');
        return this.usersRepository.find({
            where: { active: false },
            relations: ['requestArea']
        });
    }
    async reactivate(id) {
        console.log(`Reativando usuário ${id}`);
        const user = await this.usersRepository.findOne({
            where: { id, active: false }
        });
        if (!user) {
            console.log(`Usuário ${id} não encontrado ou já ativo`);
            return null;
        }
        user.active = true;
        await this.usersRepository.save(user);
        console.log(`Usuário ${id} reativado com sucesso`);
        return { message: `Usuário ${id} reativado com sucesso` };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(Users_1.Users)),
    __param(1, (0, typeorm_1.InjectRepository)(RequestAreas_1.RequestAreas)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.js.map