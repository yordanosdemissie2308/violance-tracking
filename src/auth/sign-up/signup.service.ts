import { Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";
import { SignUp } from "./signup.entity";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class SignUpService {
  constructor(
    @InjectRepository(SignUp)
    private readonly signUpRepository: Repository<SignUp>,
  ) {}

  // ✅ Signup a new user
  async signup(userData: CreateUserDto): Promise<SignUp> {
    const existingUser = await this.signUpRepository.findOne({
      where: { email: userData.email },
    });
    if (existingUser) throw new BadRequestException('Email already registered');

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = this.signUpRepository.create({
      ...userData,
      password: hashedPassword,
    });

    return this.signUpRepository.save(newUser);
  }

  // ✅ Get all users
  async findAll(): Promise<SignUp[]> {
    return this.signUpRepository.find();
  }

  // ✅ Get one user by id
  async findOne(id: string): Promise<SignUp> {
    const user = await this.signUpRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }
}
