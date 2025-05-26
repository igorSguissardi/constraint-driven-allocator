import { IsNotEmpty, IsOptional, IsBoolean, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePowerDto {
  @ApiProperty({
    description: 'Nome da potência',
    example: '110 cv',
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  name: string;

  @ApiPropertyOptional({
    description: 'Status da potência (ativo/inativo)',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;
}

export class UpdatePowerDto {
  @ApiPropertyOptional({
    description: 'Nome da potência',
    example: '115 cv',
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Status da potência (ativo/inativo)',
    example: true,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;
}
