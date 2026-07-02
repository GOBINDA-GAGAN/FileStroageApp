import { Router } from "express";

import {registerController,} from "../../controllers/auth/auth.controller";



const authRouter = Router();

// Public Routes
authRouter.post("/register", registerController);


export default authRouter;