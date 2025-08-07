import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

@Schema()
export class Vehicle extends Document{
    @Prop({required: true})
    brand: string;

    @Prop({required: true})
    modelVehicle: string;

    @Prop({required: true})
    color: string;

    @Prop({required: true, unique: true})
    licensePlate: string;

    @Prop({required: true})
    milage: number;

    @Prop()
    observation?:string;

    @Prop({ type: Types.ObjectId, ref: 'Company', required: true })
    companyId: Types.ObjectId;
}

export const VehicleShema = SchemaFactory.createForClass(Vehicle);