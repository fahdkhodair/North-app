import {Router} from "express";
import * as categoryServices from "../services/category.services.js";
import { authenticate } from "../Middleware/index.js";

const router = Router();
router.post("/", categoryServices.createCategory);
router.get("/",authenticate ,categoryServices.getAllCategories);
router.get("/:id", authenticate, categoryServices.getCategoryById);
router.put("/:id", authenticate, categoryServices.updateCategory);
router.delete("/:id", authenticate, categoryServices.deleteCategory);
export default router;