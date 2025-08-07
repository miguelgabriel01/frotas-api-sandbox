import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Vehicle } from "./schema/vehicle.schema";
import { CreateVehicleDto } from "./dto/create-vehicle.dto";
import { UpdateVehicleDto } from "./dto/update-vehicle.dto";
import { FilterQuery, Model } from "mongoose";

@Injectable()
export class VehicleService{
    constructor(
        @InjectModel(Vehicle.name) private vehicleModel: Model<Vehicle>,
    ){}

    //fluxo para cadastrar veiculo
    async create(createVehicleDto: CreateVehicleDto, companyId: string): Promise<Vehicle>{
        const { licensePlate, ...rest } = createVehicleDto;

        //verifica se já existe um veiculo com a placa informada
        const existingVehicle = await this.vehicleModel.findOne({ $or:[{licensePlate}],});

        if(existingVehicle){
            throw new BadRequestException("A placa informada já pertence a um outro veiculo.");
        }

        const vehicle = new this.vehicleModel({...rest,companyId, licensePlate});
        return vehicle.save();
    }

    //fluxo para listar todos os veiculos cadastrados(tmb por cor e marca)
    async searchAllVehicle(companyId: string, brand?: string, color?:string): Promise<Vehicle[]>{
        const query: any = {companyId};
        if(brand){
            query.brand = { $regex: new RegExp(brand, "i") };
        }
        if(color){
            query.color = { $regex: new RegExp(color, "i") };
        }
        return this.vehicleModel.find(query);
    }
    
    //fluxo para listar motorista por id
    async searchOneById(id: string, companyId: string): Promise<Vehicle>{
        const vehicle = await this.vehicleModel.findById(id);
        if(!vehicle){
            throw new NotFoundException("Veiculo não encontrado.");
        }
        if(vehicle.companyId.toString() !== companyId){
            throw new NotFoundException("Erro de autenticação/veiculo invalido na base de dados.");
        }
        return vehicle;
    }

    //fluxo para atualizar veiculos
    async update(id: string, updateVehicleDto: UpdateVehicleDto, companyId: string): Promise<Vehicle>{
        const vehicle = await this.searchOneById(id, companyId);//busca o veiculo atual reutilizando o fluxo já criado searchOneById
        const {licensePlate} = updateVehicleDto;
        const orConditions: FilterQuery<Vehicle>[] = []//cria um array para armazenar condições

        if(licensePlate) orConditions.push({licensePlate});//se foi passado uma nova placa, adiciona condição para verificar duplicidade
        if(orConditions.length >0){
            const existingVehicle = await this.vehicleModel.findOne({
                companyId,//verifica apenas na mesma empresa logada
                $or: orConditions,//vefirica se já existe um outro veiculo com os mesmo dados passados
                _id: {$ne: id},//exclui o veiculo atual da busca
            });

            if(existingVehicle){
                throw new BadRequestException("Placa já cadastrada em outro veiculo");
            }
        }
        Object.assign(vehicle, updateVehicleDto);
        return vehicle.save();
    }

    //fluxo para excluir um veiculo
    async remove(id: string, companyId: string): Promise<{message: string}>{
        const vehicle = await this.searchOneById(id, companyId);//mais uma vez, reutilizamos um fluxo
        await this.vehicleModel.deleteOne({_id: vehicle._id});
        return{message: "Veiculo Removido com sucesso"};
    }
}
