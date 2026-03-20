import { createUser,loginUser,profileUser,logout } from "../controllers/user.js";
import { createValidation,loginValidation } from "../validation/userValidation.js";

export function userRouter(router)
{
    router.post("/user/register",createValidation,(req,res)=>createUser(req,res));
    router.post("/user/auth",(req,res)=>createUser(req,res)); //Реализовать
    router.post("/user/login",loginValidation,(req,res)=>loginUser(req,res));
    router.post("/user",(req,res)=>profileUser(req,res));
    router.post("/logout",(req,res)=>logout(req,res));
    return;
}