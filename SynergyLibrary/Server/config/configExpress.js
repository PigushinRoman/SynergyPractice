import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { configRouter } from "./configRoutes.js";

export class ConfigedExpress
{

    constructor()
    {
        this.app = express();
        this.app.use(cors({ origin:["http://127.0.0.1:3000","http://localhost:3000"],credentials:true   }));
        this.app.use(express.json());
        this.app.use(cookieParser());
        this.app.use("/uploads",express.static("./public/upload"));
        this.app.use(express.static('public'));
        this.port = 3333;
    }

    async run()
    {
        configRouter(this.app.router);
        this.app.listen(this.port,(err)=>{
            if(err)
            {
                console.log(err.message);
            }
            console.log("Server - OK")
        })
    }
}