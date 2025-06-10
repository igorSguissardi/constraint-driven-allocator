/**
 * @module UsersService
 * @description
 * Serviço responsável pelo gerenciamento de usuários no sistema.
 * Implementa a lógica de negócio para CRUD de usuários, controle
 * de acesso, autenticação e associações com áreas de requisição.
 * Gerencia perfis e permissões dos usuários.
 */

/**
 * @class UsersService
 * @description
 * Implementa os serviços relacionados a usuários.
 * Funcionalidades:
 * - Criação de novos usuários
 * - Atualização de perfis
 * - Gerenciamento de roles
 * - Validação de credenciais
 * - Associação com áreas
 * - Controle de acesso
 * 
 * @property {Repository<Users>} usersRepository - Repositório de usuários
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../models/entities/Users';
import { RequestAreas } from '../models/entities/RequestAreas';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(RequestAreas)
    private readonly requestAreasRepository: Repository<RequestAreas>
  ) {}

  async findAll() {
    console.log('Buscando todos os usuários ativos');
    return this.usersRepository.find({ 
      where: { active: true },
      relations: ['requestArea'] 
    });
  }

  async findById(id: number) {
    console.log(`Buscando usuário por ID: ${id}`);
    return this.usersRepository.findOne({ 
      where: { id, active: true },
      relations: ['requestArea']
    });
  }

  async findByEmail(email: string) {
    console.log(`Buscando usuário por email: ${email}`);
    return this.usersRepository.findOne({
      where: { email, active: true },
      relations: ['requestArea']
    });
  }

  async create(userData: { 
    name?: string; 
    email: string; 
    password: string; 
    role?: number; 
    requestArea?: any; 
    createdAt?: Date 
  }) {
    console.log('Criando usuário no serviço');
    
    // Se createdAt não foi fornecido, usar a data atual
    if (!userData.createdAt) {
      userData.createdAt = new Date();
    }
    
    const user = new Users();
    user.email = userData.email;
    user.password = userData.password;
    user.name = userData.name || ''; // Usar string vazia se nome não for fornecido
    user.role = userData.role || 3; // Default para role 3 (usuário comum)
    user.createdAt = userData.createdAt;
    user.active = true;
    
    // Verificar se requestArea foi fornecido
    if (userData.requestArea) {
      if (typeof userData.requestArea === 'number') {
        user.requestArea = { id: userData.requestArea } as RequestAreas;
      } else if (typeof userData.requestArea === 'object' && userData.requestArea.id) {
        user.requestArea = { id: userData.requestArea.id } as RequestAreas;
      }
    }
    
    const savedUser = await this.usersRepository.save(user);
    console.log('Usuário criado com sucesso:', savedUser.id);
    return savedUser;
  }

  async update(id: number, updateData: { name?: string; email?: string; password?: string; role?: number; requestArea?: any }) {
    console.log(`Atualizando usuário ${id} no serviço`);
    
    const user = await this.usersRepository.findOne({ where: { id, active: true } });
    if (!user) {
      console.log(`Usuário ${id} não encontrado ou inativo`);
      return null;
    }

    // Atualizar apenas os campos fornecidos
    if (updateData.name !== undefined) user.name = updateData.name;
    if (updateData.email !== undefined) user.email = updateData.email;
    if (updateData.password !== undefined) user.password = updateData.password;
    if (updateData.role !== undefined) user.role = updateData.role;
    
    if (updateData.requestArea !== undefined) {
      if (typeof updateData.requestArea === 'number') {
        user.requestArea = { id: updateData.requestArea } as RequestAreas;
      } else if (typeof updateData.requestArea === 'object' && updateData.requestArea.id) {
        user.requestArea = { id: updateData.requestArea.id } as RequestAreas;
      } else {
        // Use undefined with type assertion instead of null
        user.requestArea = undefined as any;
      }
    }

    const updatedUser = await this.usersRepository.save(user);
    console.log(`Usuário ${id} atualizado com sucesso`);
    return updatedUser;
  }

  async remove(id: number) {
    console.log(`Desativando usuário ${id} no serviço (soft delete)`);
    
    const user = await this.usersRepository.findOne({ 
      where: { id, active: true } 
    });
    if (!user) {
      console.log(`Usuário ${id} não encontrado ou já inativo`);
      return null;
    }

    // Soft delete: marcar como inativo em vez de remover
    user.active = false;
    await this.usersRepository.save(user);
    
    console.log(`Usuário ${id} desativado com sucesso`);
    return { message: `Usuário ${id} desativado com sucesso` };
  }

  // Método adicional para listar usuários inativos (se necessário)
  async findInactive() {
    console.log('Buscando usuários inativos');
    return this.usersRepository.find({ 
      where: { active: false },
      relations: ['requestArea'] 
    });
  }

  // Método para reativar um usuário (se necessário)
  async reactivate(id: number) {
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
}
