import { Controller, Post, Body, UseGuards, Req, Get, Query, Patch, Param } from "@nestjs/common";
import { VehicleUsageService } from "./vehicle-usage.service";
import { CreateVehicleUsageDto } from "./dto/create-vehicle-usage.dto";
import { Vehicle } from "src/vehicle/schema/vehicle.schema";
import { ApiBearerAuth, ApiParam, ApiQuery, ApiTags } from "@nestjs/swagger";
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@ApiTags("Vehicle-usage")
@Controller("vehicle-usage")
export class VehicleUsageController {
    constructor(private readonly vehicleUsageService: VehicleUsageService) { }

    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post("create")
    async create(@Body() dto: CreateVehicleUsageDto, @Req() req: any) {
        const companyId = req.user.sub;
        return this.vehicleUsageService.create(dto, companyId);
    }

    //listar veiculos cadastrados
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Get("list")
    async findAll(@Req() req: any) {
        const companyId = req.user.sub;
        return this.vehicleUsageService.searchAllUsage(companyId);
    }

    //finalizar agendamento de veiculo
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({ name: "id", required: true, description: "ID do registro de agendamento" })
    @Patch('finish/:id')
    async finishVehicleUsage(@Param('id') id: string) {
        const result = await this.vehicleUsageService.finishUsageById(id);
        return {
            message: 'Uso do veículo finalizado com sucesso',
            data: result,
        };
    }

}