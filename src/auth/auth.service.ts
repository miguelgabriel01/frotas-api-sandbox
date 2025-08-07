import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { CompanyService } from "src/company/company.service";
import * as bcrypt from "bcrypt";

@Injectable()
export class AuthService{
    constructor(
        private readonly companyService: CompanyService,
        private readonly jwtService: JwtService,
    ){}

    async login(email: string, password: string){
        
        //primeiro ele busca informações no banco usando o email como base
        const company = await this.companyService.searchByEmail(email);
        if(!company){
            throw new UnauthorizedException("Email ou senha invalidos");
        }

        //depois ele compara a senha passada via requisição com a senha salva no banco de dados
        const passwordCorrect = await bcrypt.compare(password, company.password);
        if(!passwordCorrect){
            throw new UnauthorizedException("Email ou senha Invalidos");
        }

        const payload = {sub: company._id, email: company.email};
        return {
            acess_token: this.jwtService.sign(payload),
            id: company._id,
            businessName: company.businessName,
            email: company.email,
        };
    }
}