import { registerSchema } from "../../validators/auth.validators";
import { registerService } from "../../services/auth/auth.service";
import { Request, Response } from "express";
import { HTTPSTATUS } from "../../config/http.config";

export const registerController = async (req: Request, res: Response) => {

  const body = registerSchema.parse((req.body))

  const data = await registerService(body);

  return res.status(HTTPSTATUS.CREATED).json({
    message: "user created successfully",
    data: data
  })

};