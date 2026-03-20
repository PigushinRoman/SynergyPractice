import { handleValidationErrors } from "../utils/errorHandler.js";
import { setTokenToCookie } from "../utils/setCookie.js";
import { hashPassword,comparePassword } from "../utils/hashPasswordHelpers.js"
import { generateToken,decodeToken } from "../utils/authentificationHelpers.js"
import { User } from "../models/User.js";

export async function createUser(req,res)
{

    console.log(req.body)
    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }
    req.body.hash = await hashPassword(req.body.password);

    const {email,fullname,hash,userType} = req.body;
    const userData = {email,fullname,hash,userType};
    

    try {

        const user = await User.create(userData);
        const token = generateToken(user.id);
        setTokenToCookie(res,token);
        const responseData = {userData};
        res.status(200).json(responseData);
        return;
    } 

    catch (error) {
        console.log(`ERROR-LOG ${error}`)
        error.errors[0].message === "email must be unique" ? res.status(400).json({response:"Bad request"}) : res.status(500).json({response:"Server error"}) 
        return;
    }
}

export function authUser(req,res,next)
{
    const token = req.cookies.token;
    if(!token){

        res.status(403).json({"response":"No access"});
        return
    }
    const userId = decodeToken(token).id;
    const newToken = generateToken(userId);
    setTokenToCookie(res,newToken);

    if(!userId){

        res.status(403).json({"response":"No access"});
        return
    }
    
    req.userID = userId;
    next();
}

export async function loginUser(req,res)
{
    const validationErrors = handleValidationErrors(req);
        if(validationErrors){
    
            res.status(400).json({
                response:"Validation error",
                errors:validationErrors
            });
            return;
        }
        
        try {
    
            const clientData = req.body;
            const user = await User.findOne({where:{email:clientData.email}});
            if(!user){
                res.status(400).json({response:"Not exist",error:"Юзера не существует или введён не верный пароль"});
                return;
            }
    
            const isPasswordCorrect = await comparePassword(clientData.password,user.hash);
            if(!isPasswordCorrect){
    
                console.log(isPasswordCorrect)
                res.status(400).json({response:"Такого юзера не существует или введён не верный пароль"});
                return;
            }
            const {hash,createdAt,updatedAt,...data} = user.dataValues;
            const token = generateToken(user.id);
            setTokenToCookie(res,token);
            res.status(200).json(data);
            return;
        }
    
        catch (error) {
            console.log(`USER CONTROLLER -> ${error}`)
            res.status(500).json({response:"Server error"});
            return;
        }
}

export async function profileUser(req,res)
{
    try {
        const token = req.cookies.token;
        if(!token)
        {
            res.status(403).json({response:"No access"});
            return;
        }
        
        const userId = decodeToken(token).id;
        if(!userId)
        {
            res.status(400).json({response:"Bad request"});
            return;
        }
        const user = await User.findOne({
            where:{
                id:userId
            }
        });
        if(!user)
        {
            console.log("asd")
            res.status(400).json({response:"Bad request"});
            return;
        }
        const {id,email,fullname,userType} = user;
        res.status(200).json({id,email,fullname,userType});
        return;

    } catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}

export async function logout(req,res) {
    res.clearCookie("token", {
        sameSite: "Lax",
        httpOnly: true,
        secure: false
    });
    res.redirect('/');
    return;
}