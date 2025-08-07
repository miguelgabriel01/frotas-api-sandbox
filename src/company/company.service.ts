import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as bcrypt from "bcrypt";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { Company } from "./schema/company.schema";

@Injectable()
    export class CompanyService{
        constructor(
            @InjectModel(Company.name) private companyModel: Model<Company>,
        ){}

        //fluxo para cadastrar a empresa com a senha já criptografada
        async create(createCompanyDto: CreateCompanyDto): Promise<Company>{
            const{ password,email, cnpj, ...rest} = createCompanyDto;
            
            //validações referente a uso de E-mail e CNPJ dupicados
            
            //CNPJ
            const cnpjInUse = await this.companyModel.findOne({cnpj});
            //console.log("Resultado da busca pelo CNPJ: " + cnpjInUse);
            if(cnpjInUse){
                throw new ConflictException("Este CNPJ já está cadastrado.");
            }

            //E-mail
            const emailInUse = await this.companyModel.findOne({email});
            //console.log("resultado da busca pelo email: " + emailInUse);
            if(emailInUse){
                throw new ConflictException("Este E-mail já está cadastrado.");
            }

            const hash  = await bcrypt.hash(password,10);
            const newCompany = new this.companyModel({...rest,email, cnpj, password: hash});
            return newCompany.save();
        }

        //fluxo para buscar email e autenticar empresa
        async searchByEmail(email: string): Promise<Company>{
            const company = await this.companyModel.findOne({email});
            if(!company){
                throw new NotFoundException("Empresa não encontrada.");
            }
            return company
        }

        //fluxo que busca dados da empresa já logada
        async searchByID(id: string): Promise<Company>{
            const company = await this.companyModel.findById(id);
            if(!company){
                throw new NotFoundException("Empresa não encontrada.");
            }
            return company;
        }

        //fluxo para atualizar os dado da empresa
        async update(id: string, date: Partial<Company>): Promise<Company>{
            const company = await this.companyModel.findByIdAndUpdate(id, date,{new: true});
            if(!company){
                throw new NotFoundException("Empresa não encontrada.");
            }
            return company;
        }

        //fluxo para deletar conta/dados da empresa
        async delete(email: string, password: string): Promise<string>{
            console.log("Dados reecebidos para deletar: " + email + " " + password)
            const company = await this.companyModel.findOne({email});
            console.log("valor var comapnay: " + company)
            if(!company){
                throw new UnauthorizedException("Empresa não encontrada.");
            }

            const match = await bcrypt.compare(password, company.password);
            if(!match){
                throw new UnauthorizedException("Senha incorreta.");
            }

            await this.companyModel.deleteOne({email});
            return "Conta excluida com sucesso.";
        }
    }