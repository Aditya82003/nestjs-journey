import { Body, Controller, Get, HttpCode, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user-dto';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    getAllUsers(){
        return this.userService.getAllUsers();
    }

    @Get(':id')
    // normally the Params are string type  but if we need need to convert it into number then we have to used ParseIntPipe
    getUserById(@Param('id',ParseIntPipe) id:number){
        return this.userService.getUserById(id);
    }

    @Get('welcome/:id')
    getWelcomeMessage(@Param('id',ParseIntPipe)id:number){
        return this.userService.getWelcomeMessage(id);
    }

    //@Post is used to create a post req method and @Body is used to get the body of the request
    @Post('create')
    // this @HttpCode decorator  is used to set the status code of the resonse 
    @HttpCode(203)
    createUser(@Body() createUserDto:CreateUserDto){
        console.log(createUserDto)
        return this.userService.createUser(createUserDto);

    }

    @Patch('update/:id')
    updateUser(@Param("id",ParseIntPipe) id:number,@Body() updateUserDto:UpdateUserDto){
        return this.userService.updateUser(id,updateUserDto);  
    }

}
