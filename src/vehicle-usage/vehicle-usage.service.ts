import { BadRequestException, ConflictException, Injectable, NotFoundException, ServiceUnavailableException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { isValidObjectId, Model } from "mongoose";
import { VehicleUsage } from "./schema/vehicle-usage.schema";
import { CreateVehicleUsageDto } from "./dto/create-vehicle-usage.dto";
import { Driver } from "src/driver/schema/driver.schema";
import { Vehicle } from "src/vehicle/schema/vehicle.schema";

@Injectable()
export class VehicleUsageService {
    constructor(
        @InjectModel(VehicleUsage.name) private readonly vehicleUsageModel: Model<VehicleUsage>,
        @InjectModel('Driver') private readonly driverModel: Model<Driver>,
        @InjectModel('Vehicle') private readonly vehicleModel: Model<Vehicle>,
    ) { }

    //fluxo para salvar registros
    async create(dto: CreateVehicleUsageDto, companyId: string): Promise<VehicleUsage> {
        const { vehicleId, driverId } = dto;

        //valida os id recebidos
        if (!isValidObjectId(vehicleId)) {
            throw new BadRequestException('ID do veículo é inválido.');
        }

        if (!isValidObjectId(driverId)) {
            throw new BadRequestException('ID do motorista é inválido.');
        }
        //verificar se o motorista existe:
        const driver = await this.driverModel.findOne({ _id: driverId, companyId });
        if (!driver) {
            throw new NotFoundException("Motorista não encontrado,")
        }

        //verificar se o veiculo existe:
        const vehicle = await this.vehicleModel.findOne({ _id: vehicleId, companyId });
        if (!vehicle) {
            throw new NotFoundException("Veiculo não encontrado,")
        }

        //verifica se o veiculo já esta em uso(endDate = null)
        const vehicleBusy = await this.vehicleUsageModel.findOne({
            vehicleId,
            endDate: null,
        });

        if (vehicleBusy) {
            throw new ConflictException("Veiculo já em uso por outro motorista.");
        }

        //verifica se o motorista já esta utilizando um outro veiculo(ele pode usar apenas 1 por vez)
        const driverBusy = await this.vehicleUsageModel.findOne({
            driverId,
            endDate: null,
        });

        if (driverBusy) {
            throw new ConflictException("Motorista já esta utilizando outro veiculo.");
        }

        try {
            const usage = new this.vehicleUsageModel({
                ...dto,
                companyId,
                endDate: null,//forçar explicitamente a salvar como null
            });
            return await usage.save();
        } catch (error) {
            throw new ServiceUnavailableException("Erro ao registar a utilização do veiculo.");
        }
    }

    //fluxo para listar registros
    async searchAllUsage(companyId: string): Promise<any[]> {
        const usages = await this.vehicleUsageModel.find({ companyId });

        const result = await Promise.all(
            usages.map(async (usage) => {
                const driver = await this.driverModel.findById(usage.driverId);
                const vehicle = await this.vehicleModel.findById(usage.vehicleId);

                return {
                    _id: usage._id,
                    startDate: usage.startDate,
                    endDate: usage.endDate ?? 'O veículo está em uso no momento',
                    reason: usage.reason,
                    driver: driver
                        ? {
                            id: driver._id,
                            name: driver.name,
                            email: driver.email,
                            cpf: driver.cpf,
                            cnh: driver.cnh,
                            numberWhatsApp: driver.numberWhatsApp,
                        }
                        : null,
                    vehicle: vehicle
                        ? {
                            id: vehicle._id,
                            brand: vehicle.brand,
                            modelVehicle: vehicle.modelVehicle,
                            color: vehicle.color,
                            licensePlate: vehicle.licensePlate,
                            milage: vehicle.milage,
                            observation: vehicle.observation,
                        }
                        : null,
                };
            }),
        );

        return result;
    }

    //fluxo para finalizar o uso do veiculo
    async finishUsageById(id: string): Promise<VehicleUsage> {
        const updated = await this.vehicleUsageModel.findByIdAndUpdate(
            id,
            { endDate: new Date() },
            { new: true }
        );

        if (!updated) {
            throw new NotFoundException('Agendamento do veículo não encontrado');
        }
        return updated;
    }

}