import { User } from "../database/models/User.js";
import { hashPassword } from "../utils/hashPasswordHelpers.js";
import { generateToken,decodeToken } from "../utils/authentificationHelpers.js";
import { setTokenToCookie } from "../utils/authentificationHelpers.js";
import { comparePassword } from "../utils/hashPasswordHelpers.js";

export async function createUser(req,res){

    if(!req.body || (!req.body.password || !req.body.email || !req.body.fullname))
    {
        res.status(400).send("No body");
        return;        
    }

    const clientData = req.body;
    clientData.hash = await hashPassword(clientData.password);
    req.imageUrl ? clientData.avatar_url = req.imageUrl : 0;

    try {

        const user = await User.create(clientData);
        const token = generateToken(user.id);
        setTokenToCookie(res,token);
        const responseData = {data:{email:user.email,fullname:user.fullname,about:user.about,avatar_url:user.avatar_url}};
        res.status(200).json(responseData);
        return;
    } 

    catch (error) {

        error.errors[0].message === "email must be unique" ? res.status(400).json({response:"Bad request"}) : res.status(500).json({response:"Server error"}) 
        return;
    }
};

export async function loginUser(req,res){
    if(!req.body || (!req.body.password || !req.body.email))
    {
        res.status(400).send("No body");
        return;        
    }

    
    try {

        const clientData = req.body;

        const user = await User.findOne({where:{email:clientData.email}});
        if(!user){

            res.status(400).json({response:"Такого юзера не существует или введён не верный пароль"});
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
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}

export async function getProfile(req,res) {
    const token = req.cookies.token;
    if(!token){
        res.status(400).end();
        return
    }

    const userId = decodeToken(token).id;
    if(!userId){

        res.clearCookie("token", {
            sameSite: "Lax",
            httpOnly: true,
            secure: false
        });

        res.status(400).end();
        return
    }

    try {

        const user = await User.findOne({where:{id:userId}});
        if(!user){

            res.clearCookie("token", {
                sameSite: "Lax",
                httpOnly: true,
                secure: false
            });
            res.status(400).end();
            return;
        }
        
        const token = generateToken(user.id);
        setTokenToCookie(res,token);
        const responseData = {id:user.id,email:user.email,fullname:user.fullname,about:user.about,avatar_url:user.avatar_url};
        res.json(responseData);
        return;
    } 

    catch (error) {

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
    res.end();
    return;
}