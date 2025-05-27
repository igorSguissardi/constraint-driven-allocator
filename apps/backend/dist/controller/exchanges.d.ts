import { ExchangesService } from '../service/exchanges';
import { Exchanges } from '../models/entities/Exchanges';
import { CreateExchangeDto, UpdateExchangeDto } from '../dto/exchange.dto';
export declare class ExchangesController {
    private readonly exchangesService;
    constructor(exchangesService: ExchangesService);
    findAll(): Promise<Exchanges[]>;
    findById(id: number): Promise<Exchanges>;
    create(exchangeDto: CreateExchangeDto, user: any): Promise<Exchanges>;
    update(id: number, exchangeDto: UpdateExchangeDto, user: any): Promise<Exchanges>;
    delete(id: number): Promise<void>;
}
