import {Router} from "express";
import * as cartservice from "../services/cart.services.js";
import {authenticate,limiter} from "../Middleware/index.js";
const router = Router();
router.post("/", authenticate, cartservice.addToCart);
router.get("/",authenticate,limiter, cartservice.getCart);
export default router