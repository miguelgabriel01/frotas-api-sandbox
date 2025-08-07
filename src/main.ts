import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //await app.listen(process.env.PORT ?? 3000);
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove propriedades não declaradas no DTO
      forbidNonWhitelisted: true, // lança erro se o corpo tiver campos extras
      transform: true, // transforma os tipos automaticamente
    }),
  );
  
  // Configuração do Swagger (documentação da API)
  const config = new DocumentBuilder()
    .setTitle('API Gerenciamento de Frotas')
    .setDescription('API para gerenciar veiculos e condutores')
    .setVersion('1.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' })
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000)
  console.log('Servidor rodando em http://localhost:3000');
  console.log('Swagger disponivel em http://localhost:3000/api');
}
bootstrap();
