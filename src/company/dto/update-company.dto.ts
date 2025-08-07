import { PartialType } from "@Nestjs/mapped-types";
import { CreateCompanyDto } from "./create-company.dto";

export class UpdateCompanyDto extends PartialType(CreateCompanyDto){}