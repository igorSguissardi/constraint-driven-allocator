export declare class CreateCarDto {
    displacementId: number;
    emissionId: number;
    engineId: number;
    exchangeId: number;
    powerId: number;
    projectId: number;
    phase?: number;
    classification?: string;
    qtd?: number;
    testIds?: number[];
}
export declare class UpdateCarDto {
    displacementId?: number;
    emissionId?: number;
    engineId?: number;
    exchangeId?: number;
    powerId?: number;
    projectId?: number;
    phase?: number;
    classification?: string;
    qtd?: number;
    testIds?: number[];
}
