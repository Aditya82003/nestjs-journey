import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HelloModule } from './hello/hello.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [HelloModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
// this @ are the decorator which used for mapping the classes
export class AppModule {}
