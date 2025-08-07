import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery, ApiParam } from '@nestjs/swagger';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { IdParamDto } from 'src/vehicle/dto/idParam-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@ApiTags("Vehicle")
@Controller("vehicle")
export class VehicleController{
    constructor(private readonly vehicleService: VehicleService){}

    //cadastrar veiculo
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post("create")
    async create(@Body() dto: CreateVehicleDto, @Req() req: any){
        const companyId = req.user.sub;
        return this.vehicleService.create(dto, companyId);
    }

    //listar veiculos cadastrados
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiQuery({name: "brand", required: false, description: "Filtrar pelo modelo do veiculo."})
    @ApiQuery({name: "color", required: false, description: "Filtrar pela cor do veiculo."})
    @Get("list")
    async findAll(@Req() req: any, @Query("brand") brand?: string, @Query("color") color?: string){
        const companyId = req.user.sub;
        return this.vehicleService.searchAllVehicle(companyId,brand, color);
    }

    //listar veiculos por id
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({name: "id", required: true, description: "Filtrar pelo id do veiculo."})
    @Get("list/:id")
    async findOneById(@Param(new ValidationPipe({transform: true})) params: IdParamDto, @Req() req: any){
        const companyId = req.user.sub;
        return this.vehicleService.searchOneById(params.id, companyId);
    }

    //atualizar dados do veiculo
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({name: "id", required: true, description: "Atualizar pelo id do veiculo."})
    @Patch("update/:id")
    async update(@Param(new ValidationPipe({transform: true})) params: IdParamDto, @Req() req: any, @Body() dto: UpdateVehicleDto){
       const companyId = req.user.sub;
       return this.vehicleService.update(params.id, dto, companyId); 
    }

    //excluir veiculo
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({name: "id", required: true, description: "Deleta pelo id do veiculo."})
    @Delete("delete/:id")
    async remove(@Param(new ValidationPipe({transform: true})) params: IdParamDto, @Req() req: any){
        const companyId = req.user.sub;
        return this.vehicleService.remove(params.id, companyId);
    }
}