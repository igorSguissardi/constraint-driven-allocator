import { IsNotEmpty, IsOptional, IsString, IsNumber, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateRequestDto {
  @ApiProperty({ description: 'ID do teste relacionado', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  testId: number;

  @ApiProperty({ description: 'ID do projeto relacionado', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  projectId: number;

  @ApiProperty({ description: 'Dias úteis necessários', example: 10 })
  @IsNumber()
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  workingDays: number;

  @ApiPropertyOptional({ description: 'Descrição da demanda de teste', example: 'Teste de desempenho do motor XYZ' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Fase do projeto', example: 2 })
  @IsOptional()
  @IsNumber()
  phase?: number;

  @ApiPropertyOptional({ description: 'Classificação', example: 'A' })
  @IsOptional()
  @IsString()
  classification?: string;

  @ApiPropertyOptional({ description: 'Carroceria', example: true })
  @IsOptional()
  @IsBoolean()
  carbody?: boolean;

  @ApiPropertyOptional({ description: 'Local', example: 'São Bernardo do Campo' })
  @IsOptional()
  @IsString()
  local?: string;

  @ApiPropertyOptional({ description: 'ID do motor', example: 1 })
  @IsOptional()
  @IsNumber()
  engineId?: number;

  @ApiPropertyOptional({ description: 'ID da cilindrada', example: 1 })
  @IsOptional()
  @IsNumber()
  displacementId?: number;

  @ApiPropertyOptional({ description: 'ID da potência', example: 1 })
  @IsOptional()
  @IsNumber()
  powerId?: number;

  @ApiPropertyOptional({ description: 'ID do câmbio', example: 1 })
  @IsOptional()
  @IsNumber()
  exchangeId?: number;

  @ApiPropertyOptional({ description: 'ID da emissão', example: 1 })
  @IsOptional()
  @IsNumber()
  emissionId?: number;

  @ApiPropertyOptional({ description: 'É destrutivo?', example: false })
  @IsOptional()
  @IsBoolean()
  destructive?: boolean;

  @ApiPropertyOptional({ description: 'ID do carro associado', example: 1 })
  @IsOptional()
  @IsNumber()
  carId?: number;

  @ApiPropertyOptional({ description: 'Simulação Virtual', example: false })
  @IsOptional()
  @IsBoolean()
  simulacaoVirtual?: boolean;

  @ApiPropertyOptional({ description: 'Simulação Física', example: false })
  @IsOptional()
  @IsBoolean()
  simulacaoFisica?: boolean;

  @ApiPropertyOptional({ description: 'Teste de Bancada', example: false })
  @IsOptional()
  @IsBoolean()
  testeBancada?: boolean;
}

export class UpdateRequestDto {
  @ApiPropertyOptional({ description: 'ID do teste relacionado', example: 1 })
  @IsOptional()
  @IsNumber()
  testId?: number;

  @ApiPropertyOptional({ description: 'ID do projeto relacionado', example: 1 })
  @IsOptional()
  @IsNumber()
  projectId?: number;

  @ApiPropertyOptional({ description: 'Dias úteis necessários', example: 10 })
  @IsOptional()
  @IsNumber()
  workingDays?: number;

  @ApiPropertyOptional({ description: 'Descrição da demanda de teste', example: 'Teste de desempenho do motor XYZ' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Fase do projeto', example: 2 })
  @IsOptional()
  @IsNumber()
  phase?: number;

  @ApiPropertyOptional({ description: 'Classificação', example: 'A' })
  @IsOptional()
  @IsString()
  classification?: string;

  @ApiPropertyOptional({ description: 'Carroceria', example: true })
  @IsOptional()
  @IsBoolean()
  carbody?: boolean;

  @ApiPropertyOptional({ description: 'Local', example: 'São Bernardo do Campo' })
  @IsOptional()
  @IsString()
  local?: string;

  @ApiPropertyOptional({ description: 'ID do motor', example: 1 })
  @IsOptional()
  @IsNumber()
  engineId?: number;

  @ApiPropertyOptional({ description: 'ID da cilindrada', example: 1 })
  @IsOptional()
  @IsNumber()
  displacementId?: number;

  @ApiPropertyOptional({ description: 'ID da potência', example: 1 })
  @IsOptional()
  @IsNumber()
  powerId?: number;

  @ApiPropertyOptional({ description: 'ID do câmbio', example: 1 })
  @IsOptional()
  @IsNumber()
  exchangeId?: number;

  @ApiPropertyOptional({ description: 'ID da emissão', example: 1 })
  @IsOptional()
  @IsNumber()
  emissionId?: number;

  @ApiPropertyOptional({ description: 'É destrutivo?', example: false })
  @IsOptional()
  @IsBoolean()
  destructive?: boolean;

  @ApiPropertyOptional({ description: 'ID do carro associado', example: 1 })
  @IsOptional()
  @IsNumber()
  carId?: number;

  @ApiPropertyOptional({ description: 'Simulação Virtual', example: false })
  @IsOptional()
  @IsBoolean()
  simulacaoVirtual?: boolean;

  @ApiPropertyOptional({ description: 'Simulação Física', example: false })
  @IsOptional()
  @IsBoolean()
  simulacaoFisica?: boolean;

  @ApiPropertyOptional({ description: 'Teste de Bancada', example: false })
  @IsOptional()
  @IsBoolean()
  testeBancada?: boolean;
}
