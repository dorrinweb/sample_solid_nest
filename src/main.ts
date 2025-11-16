import { ValidationPipe, Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const isDev = process.env.APP_MODE === 'dev';

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: isDev,
    }),
  );

  if (isDev) {
    const config = new DocumentBuilder()
      .setTitle('Solid Sample Nest API')
      .setDescription('NestJS + PostgreSQL + i18n + SOLID sample')
      .setVersion('1.0.0')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('/api/docs', app, document);
    logger.log('Swagger enabled at /api/docs');
  }

  await app.listen(3000);
  logger.log(`App running in ${isDev ? 'DEV' : 'PROD'} mode on port 3000 (inside container)`);
}

bootstrap();
