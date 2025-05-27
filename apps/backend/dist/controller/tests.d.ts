import { TestsService } from '../service/tests';
import { Tests } from '../models/entities/Tests';
import { CreateTestDto, UpdateTestDto } from '../dto/test.dto';
export declare class TestsController {
    private readonly testsService;
    constructor(testsService: TestsService);
    findAll(): Promise<Tests[]>;
    findById(id: number): Promise<Tests>;
    create(testDto: CreateTestDto): Promise<Tests>;
    update(id: number, testDto: UpdateTestDto): Promise<Tests>;
    delete(id: number): Promise<void>;
}
