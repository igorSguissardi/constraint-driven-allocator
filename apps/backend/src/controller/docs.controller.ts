/**
 * @module DocsController
 * @description
 * Controlador responsável pela documentação da API.
 * Fornece endpoints para acesso à documentação Swagger
 * e outras informações técnicas sobre os endpoints disponíveis.
 */

/**
 * @class DocsController
 * @description
 * Implementa as rotas e lógica para documentação.
 * Funcionalidades:
 * - Acesso à interface Swagger
 * - Documentação de endpoints
 * - Descrição de modelos de dados
 * - Exemplos de requisições
 * - Informações sobre autenticação
 * 
 * @property {SwaggerModule} swagger - Módulo de documentação Swagger
 */

import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';
import { join } from 'path';

@Controller()
export class DocsController {
  @Get()
  getDocumentation(@Res() res: Response) {
    return res.sendFile(join(__dirname, '..', '..', 'src/public/index.html'));
  }
}
