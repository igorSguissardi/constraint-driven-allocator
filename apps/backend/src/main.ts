import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  app.enableCors({
    origin: 'http://localhost:3001', // ou use '*' para liberar para qualquer origem (não recomendado em produção)
    credentials: true,
  });
  
  // Habilitar validação global dos DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
  
  // Configurar arquivos estáticos para a documentação
  app.useStaticAssets(join(__dirname, '..', 'src/public'));
  
  // Configurar o Swagger
  const config = new DocumentBuilder()
    .setTitle('API do Projeto Volks')
    .setDescription('API para gerenciamento de motores, deslocamentos, potências, câmbios e emissões')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  
  // Iniciar o servidor
  await app.listen(3000);
}
bootstrap();
