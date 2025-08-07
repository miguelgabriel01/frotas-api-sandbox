import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsDateString, MaxLength } from "class-validator";

export class CreateVehicleUsageDto {
    @ApiProperty({
        example: "64f8d0f41a7648a5a093248c",
        description: "ID do veiculo que será utilizado"
    })
    @MaxLength(24, { message: "O ID deve ter no maximo, 24 caracteres." })
    @IsString()
    vehicleId: string;

    @ApiProperty({
        example: "64f8d0f41a7648a5a093248c",
        description: "O ID do motorista que irá utilizar o veiculo"
    })
    @MaxLength(24, { message: "O ID deve ter no maximo, 24 caracteres." })
    @IsString()
    driverId: string;

    @ApiProperty({
        example: '2025-08-04T08:00:00.000Z',
        description: 'Data de início da utilização do veículo (formato ISO 8601)',
    })
    @IsDateString()
    startDate: string;

    @ApiProperty({
        example: 'Entrega de mercadorias',
        description: 'Motivo da utilização do veículo',
    })
    @IsString()
    @MaxLength(200, { message: "O motivo deve ter no máximo 200 caracteres." })
    reason: string;
}