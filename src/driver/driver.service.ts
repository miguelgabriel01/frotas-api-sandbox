import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { FilterQuery, Model } from "mongoose";
import { Driver } from "./schema/driver.schema";
import { CreateDriverDto } from "./dto/create-driver.dto";
import { UpdateDriverDto } from "./dto/update-driver-dto";

@Injectable()
export class DriverService {
    constructor(
        @InjectModel(Driver.name) private driverModel: Model<Driver>,
    ) { }


    //fluxo para cadastrar motorista
    async create(createDriverDto: CreateDriverDto, companyId: string): Promise<Driver> {
        const { cpf, cnh, ...rest } = createDriverDto;

        // Verifica se já existe um motorista com o mesmo CPF ou CNH
        const existingDriver = await this.driverModel.findOne({
            $or: [{ cpf }, { cnh }],
        });

        if (existingDriver) {
            throw new BadRequestException('CPF ou CNH já cadastrados em outro motorista.');
        }

        const driver = new this.driverModel({ ...rest, companyId, cpf, cnh });
        return driver.save();
    }

    //fluxo para listar todos os motoristas cadastrados
    async searchAllCompany(companyId: string, name?: string): Promise<Driver[]> {
        const query: any = { companyId };
        if (name) {
            //filtro flexivel ao MongoDB para buscar nomes parcialmente igauis
            query.name = { $regex: new RegExp(name, "i") };
        }
        return this.driverModel.find(query);
    }

    //fluxo para listar motorista por id
    async searchOneById(id: string, companyId: string): Promise<Driver> {
        const driver = await this.driverModel.findById(id);
        if (!driver) {
            throw new NotFoundException("Motorista não encontrado.");
        }
        if (driver.companyId.toString() !== companyId) {
            throw new NotFoundException("Erro de autenticação/Motorista invalido na base de dados");
        }
        return driver;
    }

    //fluxo para atualizar os motoristas
    async update(id: string, updateDriverDto: UpdateDriverDto, companyId: string,): Promise<Driver> {
        const driver = await this.searchOneById(id, companyId);// Busca motorista atual

        const { cpf, cnh } = updateDriverDto;

        const orConditions: FilterQuery<Driver>[] = [];// Cria um array para armazenar condições OR (para verificar se já existe outro motorista com o mesmo CPF ou CNH)

        if (cpf) orConditions.push({ cpf });// Se foi passado um novo CPF, adiciona condição para verificar duplicidade
        if (cnh) orConditions.push({ cnh });// Se foi passada uma nova CNH, adiciona condição para verificar duplicidade

        if (orConditions.length > 0) {
            const existingDriver = await this.driverModel.findOne({
                companyId, // verifica apenas na mesma empresa
                $or: orConditions,// Verifica se já existe outro motorista com os mesmos dados
                _id: { $ne: id },// exclui o motorista atual
            });

            if (existingDriver) {
                throw new BadRequestException('CPF ou CNH já cadastrados em outro motorista.');
            }
        }

        Object.assign(driver, updateDriverDto);
        return driver.save();
    }

    //fluxo para excluir um motorista
    async remove(id: string, companyId: string): Promise<{message: string}>{
        const driver = await this.searchOneById(id, companyId);
        await this.driverModel.deleteOne({_id: driver._id});
        return { message: "Motorista removido com sucesso" };
    }

}
