import { Injectable } from '@nestjs/common';
import { HelloService } from '../hello/hello.service';

@Injectable()
export class UserService {
    //injecting services from other modules
    // hello module must export hello service
    // hellosModule must import in user module
    constructor(private readonly helloService: HelloService) { }

    getAllUsers() {
        return [
            {
                id: 1,
                name: "Aditya"
            },
            {
                id: 2,
                name: "Astha"
            },
            {
                id: 3,
                name: "Aryan"
            }
        ]
    }

    getUserById(id:number){
        const user = this.getAllUsers().find(user => user.id === id);
        console.log(user)
        return user
    }

    getWelcomeMessage(userId:number){
        const user = this.getUserById(userId);
        
        if(!user){
            return "USer not found"
        }

        return this.helloService.getHelloWithName(user.name)

    }

    createUser({name,email,password}:{name:String,email:string,password:string}){
        return {
            id: Date.now(),
            name,
            email,
            password
        }
    }

    updateUser(id:number,{name}:{name:string}){
        const user = this.getUserById(id);
        if(!user){
            return "User not found"
        }
        user.name = name || user.name;
        return user
    }
}
