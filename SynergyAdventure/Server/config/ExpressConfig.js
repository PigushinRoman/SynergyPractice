import express from "express";
import { sequelize } from "./DatabaseConfig.js";
import { userRoutes,serviceRoutes,jorneyRoutes } from "./Routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";


export class ServerConfig
{
    constructor()
    {
        this.app = express();
        this.init = function()
        {
            //Middlewares
            this.app.use(cors({
                origin:"http://127.0.0.1:3333",
                credentials:true
            }));
            this.app.use(cookieParser());

            //Routes
            this.app.use(userRoutes(this.app));
            this.app.use(jorneyRoutes(this.app));

            serviceRoutes(this.app);

            //DB
            sequelize.sync().then(console.log("Database - 200")).catch(err=>console.log(err.message));
        }

        this.run = () => {
            this.init();
            this.app.listen(3000,err=>err ? console.log(err) : console.log("Server - 200"));
        }
    }
}