import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTestDto {
  @ApiProperty({
    description: 'Nome do teste',
    example: 'Teste de Emissões Euro 6',
  })
  @IsNotEmpty({ message: 'O nome não pode estar vazio' })
  @IsString({ message: 'O nome deve ser uma string' })
  name: string;

  @ApiPropertyOptional({
    description: 'Status do teste',
    example: 'Em andamento',
  })
  @IsOptional()
  @IsString({ message: 'O status deve ser uma string' })
  status?: string;
}

export class UpdateTestDto {
  @ApiPropertyOptional({
    description: 'Nome do teste',
    example: 'Teste de Emissões Euro 6 Atualizado',
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Status do teste',
    example: 'Concluído',
  })
  @IsOptional()
  @IsString({ message: 'O status deve ser uma string' })
  status?: string;
}