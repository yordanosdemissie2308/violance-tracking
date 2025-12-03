import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SignUp } from './auth/sign-up/signup.entity';
import { SignUpModule } from './auth/sign-up/signup.module';
import { Login } from './auth/login/login.entity';
import { LoginModule } from './auth/login/login.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '2308',
      database: 'violance-tracking',
      entities: [Login, SignUp],
      synchronize: true,
    }),
    SignUpModule,
    LoginModule,
  ],
})
export class AppModule {}
