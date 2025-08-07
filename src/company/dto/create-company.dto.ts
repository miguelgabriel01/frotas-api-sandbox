import{
    IsString,
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsPhoneNumber,
    ValidateNested,
    Length
} from "class-validator";

import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";

class AddressDTO{
    @ApiProperty({example: "Avenida das Nações Unidas"})
    @IsString()
    @IsNotEmpty()
    street: string;

    @ApiProperty({example: "13"})
    @IsString()
    @IsNotEmpty()
    number: string;

    @ApiProperty({example: "Sala 404"})
    @IsOptional()
    @IsString()
    complement: string;

    @ApiProperty({example: "Centro"})
    @IsString()
    @IsNotEmpty()
    neighborhood: string;

    @ApiProperty({example: "Igarassu"})
    @IsString()
    @IsNotEmpty()
    city: string;

    @ApiProperty({example: "PE"})
    @IsString()
    @Length(2,2)
    state: string;

    @ApiProperty({example: "651000"})
    @IsString()
    @IsNotEmpty()
    zipCode: string;
}

export class CreateCompanyDto{
    @ApiProperty({example: "Transportes rapidos MGBS LTDA"})
    @IsString()
    @IsNotEmpty()
    companyName: string;

    @ApiProperty({example: "MGBS-trasportes"})
    @IsString()
    @IsNotEmpty()
    businessName: string;

    @ApiProperty({example: "12.245.658/0001-87"})
    @IsString()
    @IsNotEmpty()
    cnpj: string;

    @ApiProperty({example: "mgbstransportadora@gmail.com"})
    @IsEmail()
    @IsNotEmpty()
    email:string;

    @ApiProperty({example: "mgbstransportes2247"})
    @IsString()
    @IsNotEmpty()
    password: string;

    @ApiProperty({example: "81993543675"})
    @IsPhoneNumber('BR')
    phone: string;

    @ValidateNested()
    @Type(() => AddressDTO)
    @ApiProperty({type: () => AddressDTO})
    adress: AddressDTO;
}