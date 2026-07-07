import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { HelloModule } from '../hello/hello.module';

@Module({
  // we need to import other module to use theri services, we do not have to immport other module services directly
  imports:[HelloModule],
  controllers: [UserController],
  providers: [UserService],
  exports:[]
})
export class UserModule {}
