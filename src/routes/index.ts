import { Router } from "express";

import { productRoutes } from "./produtcts-routes.js";

const router = Router();

router.use("/products", productRoutes);


export { router }