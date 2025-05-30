/**
 * @module AuthController
 * @description
 * Controlador responsável por gerenciar a autenticação de usuários.
 * Fornece endpoints para login e validação de credenciais.
 */

/**
 * @class AuthController 
 * @description
 * Implementa as rotas e lógica de controle para autenticação.
 * Funcionalidades:
 * - Sign in de usuários
 * - Validação de credenciais
 * - Geração de tokens JWT
 */

import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from '../service/auth.service';

@Controller('api/signin')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  async signIn(@Body() body: { email: string; password: string }) {
    return this.authService.signIn(body.email, body.password);
  }
}
