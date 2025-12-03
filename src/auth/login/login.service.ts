import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { SignUp } from '../sign-up/signup.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(SignUp)
    private readonly userRepository: Repository<SignUp>,
    private readonly jwtService: JwtService,
  ) {}

  // Login method
  async login(loginDto: LoginDto): Promise<{ accessToken: string }> {
    const { email, password } = loginDto;

    // 1️⃣ Find user by email
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    // 2️⃣ Compare password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) throw new UnauthorizedException('Invalid credentials');

    // 3️⃣ Generate JWT
    const payload = { sub: user.id, email: user.email };
    const accessToken = this.jwtService.sign(payload);

    // 4️⃣ Return token
    return { accessToken };
  }
}
