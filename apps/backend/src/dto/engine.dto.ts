import { IsNotEmpty, IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEngineDto {
  @ApiProperty({
    description: 'Nome do motor',
    example: 'Motor 1.0 TSI',
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  name: string;

  @ApiPropertyOptional({
    description: 'Status do motor (ativo/inativo)',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que cadastrou o motor',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}

export class UpdateEngineDto {
  @ApiPropertyOptional({
    description: 'Nome do motor',
    example: 'Motor 1.0 TSI Atualizado',
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Status do motor (ativo/inativo)',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que atualizou o motor',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}
