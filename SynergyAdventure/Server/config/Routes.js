import express from "express";
import { Router } from "express"
import { upload } from "../utils/fileUploader.js";
import { uploadFile } from "../controller/public.js";

import { createUser,loginUser,getProfile,logout } from "../controller/user.js";
import {createJorney,getAllJorneys,getJorney} from "../controller/jorney.js"

export function userRoutes(app)
{
    const router = Router();

    router.post("/user/register",upload.single("image"),uploadFile,createUser);
    router.post("/user/auth",express.json(),getProfile);
    router.post("/user/login",express.json(),loginUser);
    router.post("/user/logout",logout);

    return router;
}

export function jorneyRoutes(app)
{
    const router = Router();

    router.post("/jorney/add",upload.any(),uploadFile,createJorney);
    router.get("/jorney/all",getAllJorneys)
    router.get("/jorney/:id",getJorney);
    return router;
}

export function serviceRoutes(app)
{

    app.use("/public/uploads",express.static("./public"));
    app.all(/(.*)/,(req,res)=>{
        res.json({
            route:req.originalUrl,
            status: 404,
        })
    })
}