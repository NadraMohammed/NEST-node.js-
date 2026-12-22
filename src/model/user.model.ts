import { Schema ,Prop,SchemaFactory,MongooseModule,Virtual} from "@nestjs/mongoose";
import { IUser } from "../common/interface/user.interface.js";
import {  GENDERENUM, ProviderEnum, ROLEENUM, UserStatusEnum } from "../common/enum/user.enum.js";
import { SecurityService } from "../common/module/security.service.js";
import { SecurityModule } from "../common/module/security.module.js";
import { HydratedDocument } from "mongoose";

@Schema({
  timestamps: true,
  strictQuery: true,
  autoIndex: true,
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
})
export class User implements IUser {
  @Prop({
    type: String,
    required: true,
    minLength: 2, maxLength: 25
  })
  firstName: string;

  @Prop({
    type: String,
    required: true,
    minLength: 2, maxLength: 25
  })
  lastName: string;
@Virtual({
  set: function (this: IUser, value: string) {
    const [firstName, lastName] = value?.split(" ") || [];
    this.firstName = firstName;
    this.lastName = lastName;
  },
  get: function(this: IUser) {
    return `${this.firstName} ${this.lastName}`
  }
})
username?: string | undefined;
  @Prop({
    type: String,
    required: true,
    unique: true
  })
  email: string
 @Prop({ type: String, required: function (this: IUser) { return this.provider == ProviderEnum.SYSTEM } })
  password: string;

  @Prop({
    type: Number,
    default: GENDERENUM.MALE,
    enum: GENDERENUM
  })
  gender: GENDERENUM;

  @Prop({
    type: Number,
    default: ROLEENUM.USER
  })
  role: ROLEENUM;
    @Prop({
    type: Number,
    default: ProviderEnum.SYSTEM,
    enum: ProviderEnum
  })
  provider: ProviderEnum;

  @Prop({
    type: Number,
    default: UserStatusEnum.ACTIVE,
    enum: UserStatusEnum
  })
  status: UserStatusEnum;
    @Prop({ type: Date })
  changeStatusAt: Date;

  @Prop({ type: String })
  phone?: string | undefined;

  @Prop({ type: Date })
  DOB?: Date | undefined;

  @Prop({ type: String })
  confirmEmail?: string | undefined;

  @Prop({ type: String })
  image?: string;
  
  @Prop({ type: Date })
  changeCredentialsTime: Date
}
const userSchema = SchemaFactory.createForClass(User)

export type HUser = HydratedDocument<IUser>


export const UserModel = MongooseModule.forFeatureAsync([
  {
    name: User.name,
    imports: [SecurityModule],
    inject: [SecurityService],
    useFactory: (securityService: SecurityService) => {
      const schema = userSchema;

      userSchema.pre(["findOne", "find", "countDocuments"], function () {
        const query = this.getFilter()
        console.log({ query });
        if (query.paranoid != false) {
          this.setQuery({ ...query, status: { $ne: UserStatusEnum.ARCHIVE } })
        }

        console.log(this.getFilter());
      })

      userSchema.pre(["updateOne", "updateMany", "findOneAndUpdate"], function () {
        const query = this.getFilter()

        const update = this.getUpdate() as HUser
        console.log({ query, update });

        if (update.status != undefined) {
          if (update.status == UserStatusEnum.ACTIVE) {
            this.setQuery({ ...query, status: UserStatusEnum.ARCHIVE })
          }

          if (update.status == UserStatusEnum.ARCHIVE) {
            this.setQuery({ ...query, status: UserStatusEnum.ACTIVE })
          }
          this.setUpdate({ ...update, changeStatusAt: new Date() })
          console.log({ query: this.getFilter(), update: this.getUpdate() });
        }
      })

      userSchema.pre(["deleteOne", "deleteMany", "findOneAndDelete"], function () {
        const query = this.getFilter()

        if (query.force != true) {
          this.setQuery({ ...query, status: UserStatusEnum.ARCHIVE })
        }
      })

      userSchema.pre("save", async function (this: HUser & { wasNew: boolean }) {
        if (this.isModified("password")) {
          this.password = await securityService.hash(this.password)
        }
        if (this.isModified("phone")) {
          this.phone = await securityService.encrypt(this.phone as string)
        }
      })

      return schema;
    },
  }
])