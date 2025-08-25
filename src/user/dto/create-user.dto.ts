import { IsString, IsEmail, IsOptional, IsInt, Min } from 'class-validator';

export class CreateUserDto {

    @IsString()
    name: string;

    @IsInt() @Min(0)
    age:number;

    @IsEmail()
    email: string;

    @IsOptional() @IsString()
    profilePicture: string;


}
