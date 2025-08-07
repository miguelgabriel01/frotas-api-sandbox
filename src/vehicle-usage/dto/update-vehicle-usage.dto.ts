import { IsOptional, IsDateString } from 'class-validator';

export class UpdateVehicleUsageDto {
  @IsOptional()
  @IsDateString()
  endDate?: string;
}
