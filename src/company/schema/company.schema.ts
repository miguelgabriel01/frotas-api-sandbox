import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { timestamp } from "rxjs";

@Schema()
class Adress{
    @Prop({required: true}) street: string;
    @Prop({required: true}) number: string;
    @Prop() complement?: string;
    @Prop({required: true}) neighborhood: string;
    @Prop({required: true}) city: string;
    @Prop({required: true}) state: string;
    @Prop({required: true}) zipCode: string;
}

@Schema({timestamps: true})
export class Company extends Document{
    @Prop({required: true}) companyName: string;
    @Prop({required: true}) businessName: string;
    @Prop({required: true, unique: true}) cnpj: string;
    @Prop({required: true, unique: true}) email: string;
    @Prop({required: true}) password: string;
    @Prop({required: true}) phone: string;
    @Prop({type: Adress, required: true}) adress: Adress;
}

export const CompanySchema = SchemaFactory.createForClass(Company);