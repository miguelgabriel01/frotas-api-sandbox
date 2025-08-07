import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CompanyModule } from './company/company.module';
import { AuthModule } from './auth/auth.module';
import { DriverModule } from './driver/driver.module';
import { VehicleModule } from './vehicle/vehicle.module';
import { VehicleUsageModule } from './vehicle-usage/vehicle-usage.module';
@Module({
  imports: [
    ConfigModule.forRoot(), 
    MongooseModule.forRoot("..."), // Conecta ao MongoDB Atlas
    AuthModule,
    CompanyModule,
    DriverModule,
    VehicleModule,
    VehicleUsageModule,
  ],
})
export class AppModule {}
