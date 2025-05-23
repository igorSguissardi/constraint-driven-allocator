import { IsNotEmpty, IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDisplacementDto {
  @ApiProperty({
    description: 'Nome da Cilindrada',
    example: '1.0L',
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  name: string;

  @ApiPropertyOptional({
    description: 'Status da cilindrada (ativo/inativo)',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que cadastrou a cilindrada',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}

export class UpdateDisplacementDto {
  @ApiPropertyOptional({
    description: 'Nome do deslocamento',
    example: '1.0L Atualizado',
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Status do deslocamento (ativo/inativo)',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que atualizou o deslocamento',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}
