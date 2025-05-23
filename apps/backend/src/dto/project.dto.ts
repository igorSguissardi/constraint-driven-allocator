import { IsNotEmpty, IsOptional, IsString, IsBoolean, IsNumber, IsArray, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

// DTO para relacionamentos dos projetos
export class ProjectRelationshipDto {
  @ApiProperty({
    description: 'ID do item relacionado (motor, cilindrada, potência, câmbio ou emissão)',
    example: 1,
  })
  @IsNumber()
  id: number;
}

export class CreateProjectDto {
  @ApiProperty({
    description: 'Nome do projeto',
    example: 'Projeto T-Cross 2026',
  })
  @IsNotEmpty({ message: 'O nome do projeto não pode estar vazio' })
  @IsString({ message: 'O nome do projeto deve ser uma string' })
  name: string;

  @ApiProperty({
    description: 'Modelo do veículo',
    example: 'T-Cross',
  })
  @IsNotEmpty({ message: 'O modelo não pode estar vazio' })
  @IsString({ message: 'O modelo deve ser uma string' })
  model: string;

  @ApiPropertyOptional({
    description: 'Data de início da investigação',
    example: '2025-01-15T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString({}, { message: 'A data de início deve ser uma data válida' })
  startInvestigationTime?: string;

  @ApiPropertyOptional({
    description: 'Data de fim da investigação',
    example: '2025-07-15T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString({}, { message: 'A data de fim deve ser uma data válida' })
  endInvestigationTime?: string;

  @ApiProperty({
    description: 'Tempo das fases do projeto (array de números)',
    example: '[30, 45, 60, 30]',
    type: [Number],
  })
  @IsArray({ message: 'O tempo das fases deve ser um array' })
  @Type(() => Number)
  phasesTime: number[];

  @ApiPropertyOptional({
    description: 'Status do projeto',
    example: true,
    default: true
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'Local do projeto',
    example: 'São Bernardo do Campo',
  })
  @IsOptional()
  @IsString({ message: 'O local deve ser uma string' })
  local?: string;

  @ApiPropertyOptional({
    description: 'ID do usuário responsável pelo projeto',
    example: 1,
  })
  @IsOptional()
  @IsNumber({}, { message: 'O ID do usuário deve ser um número' })
  userId?: number;

  @ApiPropertyOptional({
    description: 'IDs dos motores associados ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 2 }],
  })
  @IsOptional()
  @IsArray({ message: 'Os motores devem ser um array' })
  engines?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs das cilindradas associadas ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 2 }],
  })
  @IsOptional()
  @IsArray({ message: 'As cilindradas devem ser um array' })
  displacements?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs das potências associadas ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 2 }],
  })
  @IsOptional()
  @IsArray({ message: 'As potências devem ser um array' })
  powers?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs dos câmbios associados ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 2 }],
  })
  @IsOptional()
  @IsArray({ message: 'Os câmbios devem ser um array' })
  exchanges?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs das emissões associadas ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 2 }],
  })
  @IsOptional()
  @IsArray({ message: 'As emissões devem ser um array' })
  emissions?: ProjectRelationshipDto[];
}

export class UpdateProjectDto {
  @ApiPropertyOptional({
    description: 'Nome do projeto',
    example: 'Projeto T-Cross 2027 (atualizado)',
  })
  @IsOptional()
  @IsString({ message: 'O nome do projeto deve ser uma string' })
  name?: string;

  @ApiPropertyOptional({
    description: 'Modelo do veículo',
    example: 'T-Cross',
  })
  @IsOptional()
  @IsString({ message: 'O modelo deve ser uma string' })
  model?: string;

  @ApiPropertyOptional({
    description: 'Data de início da investigação',
    example: '2025-01-15T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString({}, { message: 'A data de início deve ser uma data válida' })
  startInvestigationTime?: string;

  @ApiPropertyOptional({
    description: 'Data de fim da investigação',
    example: '2025-08-15T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString({}, { message: 'A data de fim deve ser uma data válida' })
  endInvestigationTime?: string;

  @ApiPropertyOptional({
    description: 'Tempo das fases do projeto (array de números)',
    example: '[30, 45, 60, 30]',
    type: [Number],
  })
  @IsOptional()
  @IsArray({ message: 'O tempo das fases deve ser um array' })
  @Type(() => Number)
  phasesTime?: number[];

  @ApiPropertyOptional({
    description: 'Status do projeto',
    example: false,
  })
  @IsOptional()
  @IsBoolean({ message: 'O status deve ser um booleano' })
  status?: boolean;

  @ApiPropertyOptional({
    description: 'Local do projeto',
    example: 'São José dos Pinhais',
  })
  @IsOptional()
  @IsString({ message: 'O local deve ser uma string' })
  local?: string;

  @ApiPropertyOptional({
    description: 'ID do usuário responsável pelo projeto',
    example: 2,
  })
  @IsOptional()
  @IsNumber({}, { message: 'O ID do usuário deve ser um número' })
  userId?: number;

  @ApiPropertyOptional({
    description: 'IDs dos motores associados ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 3 }],
  })
  @IsOptional()
  @IsArray({ message: 'Os motores devem ser um array' })
  engines?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs das cilindradas associadas ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 2 }, { id: 3 }],
  })
  @IsOptional()
  @IsArray({ message: 'As cilindradas devem ser um array' })
  displacements?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs das potências associadas ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 2 }, { id: 3 }],
  })
  @IsOptional()
  @IsArray({ message: 'As potências devem ser um array' })
  powers?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs dos câmbios associados ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 3 }],
  })
  @IsOptional()
  @IsArray({ message: 'Os câmbios devem ser um array' })
  exchanges?: ProjectRelationshipDto[];

  @ApiPropertyOptional({
    description: 'IDs das emissões associadas ao projeto',
    type: [ProjectRelationshipDto],
    example: [{ id: 1 }, { id: 2 }],
  })
  @IsOptional()
  @IsArray({ message: 'As emissões devem ser um array' })
  emissions?: ProjectRelationshipDto[];
}
