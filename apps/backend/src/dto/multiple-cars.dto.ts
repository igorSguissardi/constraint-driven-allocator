import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateCarDto } from './car.dto';

export class CreateMultipleCarsDto {
  @ApiProperty({ 
    description: 'Lista de carros a serem criados',
    type: [CreateCarDto],
    isArray: true
  })
  @IsNotEmpty()
  @IsArray()
  @ArrayMinSize(1, { message: 'Pelo menos um carro deve ser fornecido' })
  @ValidateNested({ each: true })
  @Type(() => CreateCarDto)
  cars: CreateCarDto[];
}
