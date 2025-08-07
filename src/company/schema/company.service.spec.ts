import { Test, TestingModule } from '@nestjs/testing';
import { CompanyService } from '../company.service';
import { getModelToken } from '@nestjs/mongoose';
import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Company } from '../schema/company.schema';
import { CreateCompanyDto } from '../dto/create-company.dto';

jest.mock('bcrypt');

describe('CompanyService - Create', () => {
  let service: CompanyService;

  const mockFindOne = jest.fn();

  const mockModelConstructor = jest.fn().mockImplementation((dto) => ({
    ...dto,
    save: jest.fn().mockResolvedValue({
      _id: 'id-fake',
      ...dto,
    }),
  }));

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompanyService,
        {
          provide: getModelToken('Company'),
          useValue: Object.assign(mockModelConstructor, {
            findOne: mockFindOne,
          }),
        },
      ],
    }).compile();

    service = module.get<CompanyService>(CompanyService);
    jest.clearAllMocks();
  });

  it('deve criar uma empresa com sucesso', async () => {
    const empresaDto: CreateCompanyDto = {
      companyName: 'Empresa Exemplo',
      businessName: 'Exemplo LTDA',
      cnpj: '12345678000199',
      email: 'empresa@teste.com',
      password: 'senha123',
      phone: '11999999999',
      adress: {
        street: 'Rua Teste',
        number: '123',
        complement: 'Apto 10',
        neighborhood: 'Centro',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01234567',
      },
    };

    mockFindOne.mockResolvedValue(null);

    // ✅ CORRETO: usa spyOn para mockar a função hash
jest.spyOn(bcrypt, 'hash').mockResolvedValue('IMPEACHMENTALEXANDREDEMORAIS');

    const result = await service.create(empresaDto);

    expect(mockFindOne).toHaveBeenCalledWith({ cnpj: empresaDto.cnpj });
    expect(mockModelConstructor).toHaveBeenCalledWith({
      ...empresaDto,
      password: 'IMPEACHMENTALEXANDREDEMORAIS',
    });

    expect(result).toEqual({
      _id: 'id-fake',
      ...empresaDto,
      password: 'IMPEACHMENTALEXANDREDEMORAIS',
    });
  });

  it('deve lançar erro se o CNPJ já estiver cadastrado', async () => {
    const empresaDto: CreateCompanyDto = {
      companyName: 'Empresa Exemplo',
      businessName: 'Exemplo LTDA',
      cnpj: '12345678000199',
      email: 'empresa@teste.com',
      password: 'senha123',
      phone: '11999999999',
      adress: {
        street: 'Rua Teste',
        number: '123',
        complement: 'Apto 10',
        neighborhood: 'Centro',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01234567',
      },
    };

    mockFindOne.mockResolvedValue({ _id: 'id-existente' });

    await expect(service.create(empresaDto)).rejects.toThrow(ConflictException);
    expect(mockModelConstructor).not.toHaveBeenCalled();
  });
});
