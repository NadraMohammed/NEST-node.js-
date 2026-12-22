import { Controller, Get } from "@nestjs/common";
import { UserService } from "./user.service.js";

@Controller("user")
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    profile() {
        return this.userService.profile()
    }
}