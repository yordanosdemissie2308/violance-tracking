import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
@IsEmail({}, { message: "Invalid email address" }) email: string;
@IsNotEmpty({message:"password is required"}) password:string;

}