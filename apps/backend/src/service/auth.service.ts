/**
 * @module AuthService
 * @description
 * Serviço responsável pela autenticação e autorização de usuários.
 * Implementa a lógica de negócio para login, validação de credenciais,
 * geração de tokens JWT e controle de sessão.
 */

/**
 * @class AuthService
 * @description
 * Implementa os serviços de autenticação do sistema.
 * Funcionalidades:
 * - Validação de credenciais
 * - Geração de tokens JWT
 * - Verificação de roles
 * - Gerenciamento de sessão
 * - Refresh de tokens
 * - Controle de acesso
 * 
 * @property {JwtService} jwtService - Serviço para manipulação de tokens JWT
 * @property {UsersService} usersService - Serviço para acesso aos dados de usuários
 */

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "./users";
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from "src/dto/user/create-user.dto";

@Injectable()
export class AuthService {
  saltOrRounds: number = 10;

  constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async signIn(email: string, password: string) {
    
    const user = await this.usersService.findByEmail(email); 
    if (!user || !user.password) {
      throw new UnauthorizedException();
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async signUp(payload: CreateUserDto) {
    const hashPass = await bcrypt.hash(payload.password, this.saltOrRounds);
    const data = {
      ...payload,
      password: hashPass
    };
    const user = await this.usersService.create(data);
    return user;
  }
}