import { IsEmail, IsNotEmpty, IsString, Matches } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateDriverDto{
    @ApiProperty({example:"Miguel Gabriel B. Dos Santos"})
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({example:"81991726743"})
    @IsString()
    @IsNotEmpty()
    numberWhatsApp: string;

    @ApiProperty({example:"miguelmotorista@gmail.com"})
    @IsEmail()
    email: string;

    @ApiProperty({example:"153.786.789-55"})
    @IsString()
    @Matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, {
    message: 'O CPF deve estar no formato 000.000.000-00.',
    })
    cpf: string;

    @ApiProperty({example:"202220282217"})
    @IsString()
    @IsNotEmpty({ message: 'A CNH é obrigatória.' })
    cnh: string;
}