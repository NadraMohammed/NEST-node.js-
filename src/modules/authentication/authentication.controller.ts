import { Body, Controller, HttpCode, HttpStatus, Post, UsePipes } from "@nestjs/common";
import { AuthenticationService } from "./authentication.service.js";
import { CValidationPipe } from "../../common/piper/custom.validation.pipe.js";
import { login } from "./authentication.validation.js";
import type { LoginDto, SignupDto } from "./Dto/authentication.dto.js";

@Controller("auth")
export class AuthenticationController {
    constructor(private readonly authenticationService: AuthenticationService) { }

    @HttpCode(HttpStatus.OK)
    @Post("/login")
    async login(
        @Body(new CValidationPipe(login)) body: LoginDto,
    ) {
        const data = await this.authenticationService.login(body)
        return { message: "Done", data }
    }

    @HttpCode(HttpStatus.OK)
    @Post("/signup")
    async signup(@Body() body: SignupDto) {
        const data = await this.authenticationService.signup(body);
        return { message: "signup", data };
    }
}