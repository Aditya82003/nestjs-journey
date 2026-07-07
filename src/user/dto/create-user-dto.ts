//when i not give name! then typescript give error because ts dosent know the type
export class CreateUserDto {
    name!: string;
    email!: string;
    password!: string;
}