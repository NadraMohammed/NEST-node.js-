import { UserStatusEnum, GENDERENUM, ProviderEnum, ROLEENUM } from "../enum/user.enum.js";

export interface IUser {

  status: UserStatusEnum;
  changeStatusAt: Date;
    firstName: string;
    lastName: string;
    username?: string;
    email: string;
    password: string;
    phone?: string;
    DOB?: Date;
    confirmEmail?: string;
    image?: string;
  
    gender: GENDERENUM;
    role: ROLEENUM;
    provider: ProviderEnum;
    changeCredtialsTime?: Date;
 
   
    createdAt?: Date;
    updatedAt?: Date;

}

