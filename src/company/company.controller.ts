import { Controller, Post, Body, UseGuards, Get, Req, Put, Delete } from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { CompanyService } from "./company.service";
import { CreateCompanyDto } from "./dto/create-company.dto";
import { JwtAuthGuard } from "src/auth/jwt-auth.guard";
import { DeleteCompanyDto } from "./dto/delete-company.dto";

@ApiTags("Company")
@Controller("company")
export class CompanyController{
    constructor(private readonly companyService: CompanyService){}

    //cadastrar empresa
    @Post("create")
    async create(@Body() dto: CreateCompanyDto){
        return this.companyService.create(dto);
    }

    //buscar dados da empresa cadastrada e logada
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Get("about")
    async getCompany(@Req() req){
        //console.log("usuario do token: " + req.user);
        return this.companyService.searchByID(req.user.sub);
    }

    //atualizar dados da empresa cadastrada e logada
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Put("update")
    async update(@Req() req, @Body() dto: CreateCompanyDto){
        return this.companyService.update(req.user.sub, dto);
    }

    //deletar conta/dados da empresa
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post("delete")
    async delete(@Req() req, @Body() body: DeleteCompanyDto){
        const email = req.user.email;//resgatado do token
        return this.companyService.delete(email, body.password);
    }
}