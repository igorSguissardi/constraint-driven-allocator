import { Repository } from 'typeorm';
import { Exchanges } from '../models/entities/Exchanges';
import { CreateExchangeDto, UpdateExchangeDto } from '../dto/exchange.dto';
export declare class ExchangesService {
    private readonly exchangesRepository;
    constructor(exchangesRepository: Repository<Exchanges>);
    findAll(): Promise<Exchanges[]>;
    findById(id: number): Promise<Exchanges>;
    create(exchangeDto: CreateExchangeDto, userId: number): Promise<Exchanges>;
    update(id: number, exchangeDto: UpdateExchangeDto, userId: number): Promise<Exchanges>;
    delete(id: number): Promise<void>;
}
