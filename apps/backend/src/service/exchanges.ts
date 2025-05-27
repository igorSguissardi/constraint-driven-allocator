import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exchanges } from '../models/entities/Exchanges';
import { CreateExchangeDto, UpdateExchangeDto } from '../dto/exchange.dto';

@Injectable()
export class ExchangesService {
  constructor(
    @InjectRepository(Exchanges)
    private readonly exchangesRepository: Repository<Exchanges>,
  ) {}

  findAll(): Promise<Exchanges[]> {
    return this.exchangesRepository.find();
  }

  async findById(id: number): Promise<Exchanges> {
    const exchange = await this.exchangesRepository.findOne({
      where: { id },
      relations: ['cars', 'user', 'projectsExchanges', 'requests'],
    });
    
    if (!exchange) {
      throw new NotFoundException(`Exchange with ID ${id} not found`);
    }
    
    return exchange;
  }

  async create(exchangeDto: CreateExchangeDto, userId: number): Promise<Exchanges> {
    if (!exchangeDto.name) {
      throw new BadRequestException('O nome do câmbio é obrigatório');
    }
    
    const newExchange = this.exchangesRepository.create({
      ...exchangeDto,
      user: { id: userId } as any,
      status: exchangeDto.status ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.exchangesRepository.save(newExchange);
  }

  async update(id: number, exchangeDto: UpdateExchangeDto, userId: number): Promise<Exchanges> {
    await this.findById(id);
    await this.exchangesRepository.update(id, {
      ...exchangeDto,
      user: { id: userId } as any,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    const result = await this.exchangesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Exchange with ID ${id} not found`);
    }
  }
}
