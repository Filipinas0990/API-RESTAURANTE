import { Router } from "express";
import { ProductController } from "../controllers/products-controller.js";

const productRoutes = Router();

const productController = new ProductController();

productRoutes.get("/", productController.index);

export { productRoutes }