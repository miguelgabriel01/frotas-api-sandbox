import { IsString, IsNotEmpty, IsOptional, IsNumber } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";


export class CreateVehicleDto{
    @ApiProperty({example: "Toyota"})
    @IsString()
    @IsNotEmpty()
    brand: string;//marca

    @ApiProperty({example: "Corolla"})
    @IsString()
    @IsNotEmpty()
    modelVehicle: string;//modelo

    @ApiProperty({example: "Preto"})
    @IsString()
    @IsNotEmpty()
    color: string;

    @ApiProperty({example: "ABC1234"})
    @IsString()
    @IsNotEmpty()
    licensePlate: string;//placa do veiculo(identificador unico)

    @ApiProperty({example: 45200})
    @IsNumber()
    @IsNotEmpty()
    milage: number;//kilometragem

    @ApiProperty({example: "Veículo em bom estado, revisão feita recentemente."})
    @IsString()
    @IsOptional()
    observation?: string;//observações sobre o veiculo
}