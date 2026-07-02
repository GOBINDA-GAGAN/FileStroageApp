import { Document, Schema, Types, model } from "mongoose";
import { comparePassword, hashPassword } from "../utils/bcrypt";

export interface UserDocument extends Document {
  _id: Types.ObjectId;

  name: string;
  email: string;
  password: string;
  profilePic?: string;

  createdAt: Date;
  updatedAt: Date;

  comparePassword(candidatePassword: string): Promise<boolean>;
  omitPassword(): Omit<UserDocument, "password">;
}

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },

    profilePic: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Hash password before saving
 */
userSchema.pre("save", async function (next) {
if (!this.isModified("password")) return;

  this.password = await hashPassword(this.password);

});

/**
 * Compare password
 */
userSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await comparePassword(candidatePassword, this.password);
};

/**
 * Remove password before sending response
 */
userSchema.methods.omitPassword = function () {
  const user = this.toObject();

  delete user.password;

  return user;
};

const User = model<UserDocument>("User", userSchema);

export default User;