import { IsNotEmpty, IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmissionDto {
  @ApiProperty({
    description: 'Nome do padrão de emissão',
    example: 'Euro 6',
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  name: string;

  @ApiPropertyOptional({
    description: 'Status do padrão de emissão (ativo/inativo)',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que cadastrou o padrão de emissão',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}

export class UpdateEmissionDto {
  @ApiPropertyOptional({
    description: 'Nome do padrão de emissão',
    example: 'Euro 6d',
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Status do padrão de emissão (ativo/inativo)',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'ID do usuário que atualizou o padrão de emissão',
    example: 1,
  })
  @IsOptional()
  userId?: number;
}
