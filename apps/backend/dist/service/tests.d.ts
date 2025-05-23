import { Repository } from 'typeorm';
import { Tests } from '../models/entities/Tests';
import { CreateTestDto, UpdateTestDto } from '../dto/test.dto';
export declare class TestsService {
    private testsRepository;
    constructor(testsRepository: Repository<Tests>);
    findAll(): Promise<Tests[]>;
    findById(id: number): Promise<Tests>;
    create(testDto: CreateTestDto): Promise<Tests>;
    update(id: number, testDto: UpdateTestDto): Promise<Tests>;
    delete(id: number): Promise<void>;
}
