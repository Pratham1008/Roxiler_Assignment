import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));

    const config = new DocumentBuilder()
        .setTitle('Store Rating Platform API')
        .setDescription('FullStack Intern Coding Challenge V1.1')
        .setVersion('1.0')
        .addBearerAuth()
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    app.enableCors({
        origin: 'http://localhost:3000',
        credentials: true,
    });

    app.setGlobalPrefix('api');

    await app.listen(process.env.PORT || 5000);
    console.log(`🚀 NestJS server running on http://localhost:${process.env.PORT || 5000}`);
}
bootstrap();
