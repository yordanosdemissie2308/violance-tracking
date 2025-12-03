import { Module } from "@nestjs/common";
import { SignUp } from "./signup.entity";
import { SignUpService } from "./signup.service";
import { SignUpController } from "./signup.controller";
import { TypeOrmModule } from "@nestjs/typeorm/dist/typeorm.module";

@Module({
  imports: [TypeOrmModule.forFeature([SignUp])],
  controllers: [SignUpController],
  providers: [SignUpService],
})
export class SignUpModule {}        