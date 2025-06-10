export declare class CreateRequestDto {
    testId: number;
    projectId: number;
    workingDays: number;
    description?: string;
    phase?: number;
    classification?: string;
    carbody?: boolean;
    local?: string;
    engineId?: number;
    displacementId?: number;
    powerId?: number;
    exchangeId?: number;
    emissionId?: number;
    destructive?: boolean;
    carId?: number;
    simulacaoVirtual?: boolean;
    simulacaoFisica?: boolean;
    testeBancada?: boolean;
}
export declare class UpdateRequestDto {
    testId?: number;
    projectId?: number;
    workingDays?: number;
    description?: string;
    phase?: number;
    classification?: string;
    carbody?: boolean;
    local?: string;
    engineId?: number;
    displacementId?: number;
    powerId?: number;
    exchangeId?: number;
    emissionId?: number;
    destructive?: boolean;
    carId?: number;
    simulacaoVirtual?: boolean;
    simulacaoFisica?: boolean;
    testeBancada?: boolean;
}
