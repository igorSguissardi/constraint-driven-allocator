import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEmail, IsString, IsNumber } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'João Silva', description: 'Nome do usuário' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: 'joao@exemplo.com', description: 'Email do usuário' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'novaSenha123', description: 'Nova senha do usuário' })
  @IsOptional()
  @IsString()
  password?: string;

  @ApiPropertyOptional({ example: 1, description: 'Role/perfil do usuário (1=Admin, 2=Manager, 3=User)' })
  @IsOptional()
  @IsNumber()
  role?: number;

  @ApiPropertyOptional({ description: 'Área de requisição do usuário' })
  @IsOptional()
  requestArea?: any;
}
