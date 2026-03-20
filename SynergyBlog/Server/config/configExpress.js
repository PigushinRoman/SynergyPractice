import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { configRouter } from "./configRoutes.js";
import 'dotenv/config';

export class ConfigedExpress
{

    constructor()
    {
        this.app = express();
        this.app.use(cors({
            origin:["http://127.0.0.1:3000","http://localhost:3000"],
            credentials:true
        }));
        this.app.use(express.json());
        this.app.use(cookieParser());
        this.app.use("/public/uploads",express.static("./public"));
        this.app.use((err, req, res, next) => {
        if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
            console.log(err)
            return res.status(400).json({response:"Bad request"});
        };

  next();
});
        this.port = process.env.defaultExpressPort;
    }

    async run()
    {
        //Данный метод собирает существующие маршруты и добавляет их в приложение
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