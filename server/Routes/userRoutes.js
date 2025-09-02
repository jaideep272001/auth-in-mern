import express from "express";
import { getUserDetails } from "../Controllers/userController.js";
import userAuth from "../Middleware/userAuth.js";

const userRoutes = express.Router();

userRoutes.get("/get-user-details",userAuth,   getUserDetails);

export default userRoutes;
