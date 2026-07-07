import { Controller, Get, Param, Query } from '@nestjs/common';
import { HelloService } from './hello.service';
import { Request } from 'express';

//in express
// rout A -> controller A -> service A

@Controller('hello')
// it is responsible for handling incoming requests  and sending back responses
//get,post,delete,put
// it use dependency injection

//@Controller('hello' = this prefix is the entry point of this controller)
export class HelloController {

    @Get()
    get(): string {
        return 'Hello World!';
    }
    constructor(private readonly helloService: HelloService) {}
    @Get("get-hello")
    // this above is the route like GET /hello then it called this gethello method
    // nut if i write something liket this @Get("abc") then the route path become like /hello/abc
    getHello(): string {
        return this.helloService.getHello();
    }
    
    //dynamic route
    @Get('user/:name')
    //these :name routes can be access by using @Pram() if u know the param name then us can pass inside decorator
    getHelloWithName(@Param('name') name: string): string {
        return this.helloService.getHelloWithName(name);
    }

    //query parameter
    @Get('query')
    getHelloWithQuery( @Query('name') name:string):string{
        return this.helloService.getHelloWithName(name)
    }

}
