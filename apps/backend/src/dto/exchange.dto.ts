import { IsNotEmpty, IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateExchangeDto {
  @ApiProperty({
    description: 'Nome do câmbio',
    example: 'Manual de 5 marchas',
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  name: string;

  @ApiPropertyOptional({
    description: 'Status do câmbio (ativo/inativo)',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que cadastrou o câmbio',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}

export class UpdateExchangeDto {
  @ApiPropertyOptional({
    description: 'Nome do câmbio',
    example: 'Manual de 6 marchas',
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Status do câmbio (ativo/inativo)',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que atualizou o câmbio',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}
