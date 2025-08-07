import { IsEmail, IsString, isString, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class AuthDto{
    @ApiProperty({example: "mgbstransportadora@gmail.com"})
    @IsEmail()
    email: string;

    @ApiProperty({example: "mgbstransportes2247"})
    @IsString()
    @MinLength(8)
    password: string
}