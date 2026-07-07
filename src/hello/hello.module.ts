import { Module } from '@nestjs/common';
import { HelloController } from './hello.controller';
import { HelloService } from './hello.service';

@Module({
    imports: [], // import other module if needed
  controllers: [HelloController],
  providers: [HelloService],
  exports :[HelloService]  // exporting services if needed in other modules
})
export class HelloModule {}
