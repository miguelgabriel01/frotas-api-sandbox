import { IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class DeleteCompanyDto{
    @ApiProperty({example: "teste123"})
    @IsString()
    password: string;
}