import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SignUp } from '../sign-up/signup.entity';
import { AuthController } from './login.controller';
import { AuthService } from './login.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([SignUp]),
    JwtModule.register({
      secret: 'JWT_SECRET',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class LoginModule {}
