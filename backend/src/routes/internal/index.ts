import { Router } from "express";
import authRouter from "./auth.route";

const internallRoute = Router();


internallRoute.use('/auth', authRouter)
export default internallRoute;