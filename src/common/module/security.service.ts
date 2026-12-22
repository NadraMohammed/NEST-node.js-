import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import crypto from 'node:crypto'
import bcrypt from 'bcrypt'




@Injectable()
export class SecurityService {
    private IV_LENGTH!:number
    private ENC_KEY!:string

  constructor(private configService: ConfigService) {
    this.ENC_KEY = this.configService.get<string>("ENC_KEY") as string
    this.IV_LENGTH=Number(this.configService.get<string>("IV_LENGTH") as string)
  }
 async  encrypt  (plaintext: string): Promise<string>  {
  const iv = crypto.randomBytes(this.IV_LENGTH)
  const cipherIv = crypto.createCipheriv("aes-256-cbc", this.ENC_KEY, iv)
  let cipherText = cipherIv.update(plaintext, "utf-8", "hex")
  cipherText += cipherIv.final("hex")
  return `${iv.toString("hex")}:${cipherText}`
}
async  decrypt  (cipherText: string): Promise<string>  {
  let [iv, encryptedData] = cipherText.split(":") as [string | Buffer, string]
  iv = Buffer.from(iv as string, "hex")

  const decipherIv = crypto.createDecipheriv("aes-256-cbc", this.ENC_KEY, iv)
  let plaintext = decipherIv.update(encryptedData, "hex", "utf-8")
  plaintext += decipherIv.final("utf-8")
  return plaintext
}
  async hash(plaintext: string, salt: number = 12, minor: 'a' | 'b' = "b"): Promise<string> {
    const saltRound = await bcrypt.genSalt(salt, minor)
    return await bcrypt.hash(plaintext, saltRound)
  }

  async compare(plaintext: string, cipherText: string): Promise<boolean> {
    return await bcrypt.compare(plaintext, cipherText)
  }
}