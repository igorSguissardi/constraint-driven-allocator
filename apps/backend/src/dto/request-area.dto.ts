import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRequestAreaDto {
  @ApiProperty({
    description: 'Nome da área de requisição',
    example: 'Engenharia',
  })
  @IsNotEmpty({ message: 'O nome da área não pode estar vazio' })
  @IsString({ message: 'O nome da área deve ser uma string' })
  name: string;
}

export class UpdateRequestAreaDto {
  @ApiPropertyOptional({
    description: 'Nome da área de requisição',
    example: 'Engenharia de Motores',
  })
  @IsOptional()
  @IsString({ message: 'O nome da área deve ser uma string' })
  name?: string;
}
