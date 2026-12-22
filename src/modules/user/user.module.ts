import { Module } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";
import { UserModel } from "../../model/user.model.js";


@Module({
  imports: [UserModel],
  exports: [UserModel],
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule { }