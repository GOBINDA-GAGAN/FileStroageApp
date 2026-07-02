import { RegisterSchemaType } from "../../validators/auth.validators";
import User from "../../model/user.model";
import Storage from "../../model/storage.model";
import { ConflictException } from "../../utils/app-error";
import { logger } from "../../utils/logger";

export const registerService = async (body: RegisterSchemaType) => {
    try {
        const existingUser = await User.findOne({
            email: body.email,
        });

        if (existingUser) {
            throw new ConflictException("User already exists");
        }

        const newUser = new User(body);

        await newUser.save();

        await Storage.create({
            userId: newUser._id,
        });

        return {
            user: newUser.omitPassword(),
        };
    } catch (error) {
        logger.error("Error while registering user",);
        throw error;
    }
};