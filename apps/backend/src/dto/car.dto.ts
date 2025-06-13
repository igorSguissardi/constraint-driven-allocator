import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsNumber, IsArray, IsString } from 'class-validator';

export class CreateCarDto {
  @ApiProperty({ example: 1, description: 'ID da cilindrada' })
  @IsNotEmpty()
  @IsNumber()
  displacementId: number;

  @ApiProperty({ example: 1, description: 'ID da emissão' })
  @IsNotEmpty()
  @IsNumber()
  emissionId: number;

  @ApiProperty({ example: 1, description: 'ID do motor' })
  @IsNotEmpty()
  @IsNumber()
  engineId: number;

  @ApiProperty({ example: 1, description: 'ID do câmbio' })
  @IsNotEmpty()
  @IsNumber()
  exchangeId: number;

  @ApiProperty({ example: 1, description: 'ID da potência' })
  @IsNotEmpty()
  @IsNumber()
  powerId: number;

  @ApiProperty({ example: 1, description: 'ID do projeto' })
  @IsNotEmpty()
  @IsNumber()
  projectId: number;

  @ApiPropertyOptional({ example: 1, description: 'Fase do projeto' })
  @IsOptional()
  @IsNumber()
  phase?: number;

  @ApiPropertyOptional({ example: 'A', description: 'Classificação do carro' })
  @IsOptional()
  classification?: string;

  @ApiPropertyOptional({ example: 5, description: 'Quantidade de carros' })
  @IsOptional()
  @IsNumber()
  qtd?: number;

  @ApiPropertyOptional({ 
    description: 'IDs das requests (demandas) a serem associadas ao carro', 
    example: [1, 2, 3],
    type: [Number]
  })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  testIds?: number[];
}

export class UpdateCarDto {
  @ApiPropertyOptional({ example: 1, description: 'ID da cilindrada' })
  @IsOptional()
  @IsNumber()
  displacementId?: number;

  @ApiPropertyOptional({ example: 1, description: 'ID da emissão' })
  @IsOptional()
  @IsNumber()
  emissionId?: number;

  @ApiPropertyOptional({ example: 1, description: 'ID do motor' })
  @IsOptional()
  @IsNumber()
  engineId?: number;

  @ApiPropertyOptional({ example: 1, description: 'ID do câmbio' })
  @IsOptional()
  @IsNumber()
  exchangeId?: number;

  @ApiPropertyOptional({ example: 1, description: 'ID da potência' })
  @IsOptional()
  @IsNumber()
  powerId?: number;

  @ApiPropertyOptional({ example: 1, description: 'ID do projeto' })
  @IsOptional()
  @IsNumber()
  projectId?: number;

  @ApiPropertyOptional({ example: 1, description: 'Fase do projeto' })
  @IsOptional()
  @IsNumber()
  phase?: number;

  @ApiPropertyOptional({ example: 'A', description: 'Classificação do carro' })
  @IsOptional()
  classification?: string;

  @ApiPropertyOptional({ example: 5, description: 'Quantidade de carros' })
  @IsOptional()
  @IsNumber()
  qtd?: number;

  @ApiPropertyOptional({ 
    description: 'IDs das requests (demandas) a serem associadas ao carro', 
    example: [1, 2, 3],
    type: [Number]
  })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  testIds?: number[];
}
