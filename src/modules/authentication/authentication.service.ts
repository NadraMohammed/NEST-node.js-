import { ConflictException, Injectable } from '@nestjs/common';

import { LoginDto, SignupDto } from './Dto/authentication.dto.js';
import { SecurityService } from '../../common/module/security.service.js';
import { userRepository } from '../../common/repository/user.repository.js';
import { IUser } from '../../common/interface/user.interface.js';
import { NotFoundException } from '@nestjs/common';
import { ProviderEnum } from '../../common/enum/user.enum.js';
@Injectable()
export class AuthenticationService {
    constructor(private readonly userRepository: userRepository, private readonly securityService: SecurityService) { }
    async signup({ email, password, phone, username }: SignupDto): Promise<IUser> {
    const exist = await this.userRepository.findOne({ filter: { email } })
    if (exist) {
      throw new ConflictException("Email exist")
    }
    const user = await this.userRepository.createOne({
      data: {
        email,
        username,
        password,
        phone,
      }
    })
    return user.toJSON()
  }
    async login({ email, password }: LoginDto, issuer?: string): Promise<IUser> {
  const account = await this.userRepository.findOne({
    filter: {
      email,
      provider: ProviderEnum.SYSTEM,
    }
})
if (!account) {
  throw new NotFoundException("Account not found")
}

const match = await this.securityService.compare(password, account.password)
if (!match) {
  throw new NotFoundException("Password not match")

}
return account.toJSON()
}
}