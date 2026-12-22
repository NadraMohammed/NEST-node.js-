import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller.js";
import { AuthenticationService } from "./authentication.service.js";
import { userRepository } from "../../common/repository/user.repository.js";
import { SecurityModule } from "../../common/module/security.module.js";
import { UserModule } from "../user/user.module.js";
@Module({
    imports: [SecurityModule,UserModule],
    controllers: [AuthenticationController],
    providers: [AuthenticationService,userRepository],
    exports: [AuthenticationService]
})
export class AuthenticationModule {}