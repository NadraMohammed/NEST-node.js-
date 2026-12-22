import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService {
  constructor() { }

  profile() {
    return { id: 12345, name: "mariam" }
  }
}