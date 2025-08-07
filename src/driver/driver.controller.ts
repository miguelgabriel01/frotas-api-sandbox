import { Post, Body, Get, Req, Param, Put, Delete, UseGuards, Controller, Query, ValidationPipe, Patch } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiQuery, ApiParam } from '@nestjs/swagger';
import { DriverService } from './driver.service';
import { CreateDriverDto } from './dto/create-driver.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { IdParamDto } from './dto/idParam-drive.dto';
import { UpdateDriverDto } from './dto/update-driver-dto';

@ApiTags("Driver")
@Controller("driver")
export class DriverController {
    constructor(private readonly driverService: DriverService) { }

    //cadastrar motorista
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @Post("create")
    async create(@Body() dto: CreateDriverDto, @Req() req: any) {
        const companyId = req.user.sub;//o ID da empresa resgatado do Token
        return this.driverService.create(dto, companyId);
    }

    //listar motoristas cadastrados
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiQuery({ name: "name", required: false, description: "Filtrar pelo nome do motorista" })
    @Get("list")
    async findAll(@Req() req: any, @Query("name") name?: string) {
        const companyId = req.user.sub;
        return this.driverService.searchAllCompany(companyId, name);
    }

    //listar motoristas por id
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({ name: "id", required: true, description: "Filtrar pelo id do motorista" })
    @Get("list/:id")
    async findOneById(@Param(new ValidationPipe({ transform: true })) params: IdParamDto, @Req() req: any) {
        const companyId = req.user.sub;
        return this.driverService.searchOneById(params.id, companyId);
    }

    //atualizar dados do motorista
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({ name: "id", required: true, description: "Atualizar pelo id do motorista" })
    @Patch("update/:id")
    async update(@Param(new ValidationPipe({ transform: true })) params: IdParamDto,@Req() req: any, @Body() dto: UpdateDriverDto) {
        const companyId = req.user.sub;
        return this.driverService.update(params.id, dto, companyId);
    }

    //deletar motorista
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiParam({ name: "id", required: true, description: "Deletar pelo id do motorista" })
    @Delete("delete/:id")
    async remove(@Param(new ValidationPipe({ transform: true })) params: IdParamDto,@Req() req: any){
        const companyId = req.user.sub;
        return this.driverService.remove(params.id,companyId);
    }
}
