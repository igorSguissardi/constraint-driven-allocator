/**
 * @module ProtectedController
 * @description 
 * Controlador responsável por rotas protegidas que requerem autenticação.
 * Fornece endpoints para validação de token e acesso a recursos seguros.
 */

/**
 * @class ProtectedController
 * @description
 * Implementa as rotas protegidas do sistema.
 * Funcionalidades:
 * - Validação de token JWT
 * - Verificação de autenticação
 * - Retorno de informações do usuário autenticado
 * 
 * @property {JwtAuthGuard} guard - Guarda de autenticação JWT
 */

import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';

@Controller('api')
export class ProtectedController {
  @UseGuards(JwtAuthGuard)
  @Get('protected')
  getProtected(@Req() req) {
    return { message: 'Token válido!', user: req.user };
  }
}
