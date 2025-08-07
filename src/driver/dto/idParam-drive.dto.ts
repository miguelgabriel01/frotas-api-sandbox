import { MaxLength, IsString } from "class-validator";

export class IdParamDto{
    @IsString()
    @MaxLength(24, { message: "O ID deve ter no maximo, 24 caracteres."})
    id: string;
}