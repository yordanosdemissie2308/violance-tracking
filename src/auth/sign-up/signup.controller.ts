import { Controller, Post, Body, Get, Param } from "@nestjs/common";
import { SignUpService } from "./signup.service";
import { SignUp } from "./signup.entity";
import { CreateUserDto } from "./dto/create-user.dto";

@Controller('auth')
export class SignUpController {
  constructor(private readonly signUpService: SignUpService) {}

  // Signup endpoint
  @Post('signup')
  async signup(@Body() body: CreateUserDto): Promise<SignUp> {
    return this.signUpService.signup(body); // ✅ call correct method
  }

  // Get all users
  @Get()
  async getAllUsers(): Promise<SignUp[]> {
    return this.signUpService.findAll();
  }

  // Get one user by id
  @Get(':id')
  async getUser(@Param('id') id: string): Promise<SignUp> {
    return this.signUpService.findOne(id);
  }
}
