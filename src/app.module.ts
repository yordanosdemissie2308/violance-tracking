import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SignUp } from './auth/sign-up/signup.entity';
import { SignUpModule } from './auth/sign-up/signup.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '2308',
      database: 'violance-tracking',
      entities: [SignUp],
      synchronize: true,
    }),
    SignUpModule,
  ],
})
export class AppModule {}
