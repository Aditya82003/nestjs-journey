import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// entry point of the app;ication

async function bootstrap() {
  // const app = await NestFactory<NestExpressApplication || NestFastifyApplication>.create(AppModule);
  //this will allow to specify which server to use
  const app = await NestFactory.create(AppModule);

  //running on port
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
