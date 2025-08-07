import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { VehicleUsageController } from "./vehicle-usage.controller";
import { VehicleUsageService } from "./vehicle-usage.service";
import { VehicleUsageSchema,VehicleUsage } from "./schema/vehicle-usage.schema";
import { Driver, DriverSchema } from "src/driver/schema/driver.schema";
import { Vehicle, VehicleShema } from "src/vehicle/schema/vehicle.schema";

@Module({
    imports: [MongooseModule.forFeature([
        {name: VehicleUsage.name, schema: VehicleUsageSchema},
        { name: Driver.name, schema: DriverSchema }, 
        { name: Vehicle.name, schema: VehicleShema },
    ])],
    controllers: [VehicleUsageController],
    providers: [VehicleUsageService],
    exports: [VehicleUsageService],
})
export class VehicleUsageModule{}