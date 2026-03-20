import { User } from "../models/User.js";
import {hashPassword,comparePassword} from "./helpers/hashPasswordHelpers.js"
import {generateToken,decodeToken} from "./helpers/authentificationHelpers.js"
import { setTokenToCookie } from "./helpers/userHelpers.js";
import { handleValidationErrors } from "./helpers/errorHandler.js";
import { UserSubcription } from "../models/UserSubscription.js";


//Контроллер создания юзера
//При ошибке валидации вернёт список ошибок. Не забыть обработать на фронте
export async function createUser(req,res){

    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    const clientData = req.body;
    clientData.hash = await hashPassword(clientData.password);

    try {

        const user = await User.create(clientData);
        const token = generateToken(user.id);
        setTokenToCookie(res,token);
        const responseData = {data:{email:user.email,fullname:user.fullname,about:user.about,avatar_url:user.avatar_url,number_of_subcribers:user.subscribers}};
        res.status(200).json(responseData);
        return;
    } 

    catch (error) {

        // Это проверка на то почему упала ошибка, если ошибку вызвало существование юзера, возвращается 400 ошибка(уведомлять неизвестного о том что юзер с какой то почтой уже есть это нарушение принципов ИБ)
        error.errors[0].message === "email must be unique" ? res.status(400).json({response:"Bad request"}) : res.status(500).json({response:"Server error"}) 
        return;
    }
};


//Контроллер авторизации
//При ошибке валидации вернёт список ошибок. Не забыть обработать на фронте
export async function loginUser(req,res){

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

        res.status(500).json({response:"Server error"});
        return;
    }
}


//Контроллер обновления юзера
//При отсутствии или проблемами с токеном, вернёт 403. Не забыть обработать на фронте(редирект на страницу авторизации)
export async function updateUser(req,res) {

    const token = req.cookies.token;
    if(!token){

        res.status(403).json({"response":"Нет доступа"});
        return
    }
    const userId = decodeToken(token).id;

    if(!userId){

        res.status(403).json({"response":"Нет доступа"});
        return
    }

    try {

        const user = await User.findOne({where:{id:userId}});
        if(!user){

            res.status(403).json({"response":"Нет доступа"});
            return
        }

        //Фильтруем данные что не должны меняться.
        const {hash,password, ...userData} = req.body;
        user.set(userData);
        await user.save();
        res.status(200).json({"response":"Профиль успешно обновлён"});
    }

    catch (error) {

        res.status(500).json({response:"Server error"});
        return;
    }

}


//Контроллер для получения публичных данных о юзере(просмотр профиля любого юзера)
export async function getUserInformation(req,res) {

    if(!req.params.id)
    {
        res.status(404).json({
            response:"Not Found"
        })
    }
    const userId = req.params.id;

    try {
        const whereClause = {id:userId};

        const token = req.cookies.token;
        const watcherId = decodeToken(token).id;

        const user = await User.findOne({

            where:whereClause,
        });

        if(!user){

            res.status(404).json({response:"Not Found"});
            return;
        }

        const responseData = {fullname:user.fullname,email:user.email,about:user.about,avatar_url:user.avatar_url,number_of_subcribers:user.subscribers}
        if(watcherId){

            const subscription = await UserSubcription.findOne({
                where:{
                    subscriberId: watcherId,
                    subscribedToId: userId
                }
            });
            if(subscription)
            {
                responseData["subscription"] = true
            }
        }
        res.json(responseData);
        return;
    } 
    
    catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}


//Контроллер для получения приватных данных о юзере(просмотр своего профиля)
export async function logout(req,res) {
    res.clearCookie("token", {
        sameSite: "Lax",
        httpOnly: true,
        secure: false
    });
    res.end();
    return;
}

export async function getProfile(req,res) {
    const token = req.cookies.token;
    if(!token){

        res.status(200).json({"data":null});
        return
    }

    const userId = decodeToken(token).id;
    if(!userId){

        res.status(200).json({"data":null});
        return
    }


    try {

        const user = await User.findOne({where:{id:userId}});
        if(!user){

            res.status(400).json({response:"Такого юзера не существует или введён не верный пароль"});
            return;
        }
        
        const token = generateToken(user.id);
        setTokenToCookie(res,token);
        const responseData = {data:{id:user.id,email:user.email,fullname:user.fullname,about:user.about,avatar_url:user.avatar_url,number_of_subcribers:user.subscribers}};
        res.json(responseData);
        return;
    } 

    catch (error) {

        res.status(500).json({response:"Server error"});
        return;
    }

}


//Контроллер для замены пароля
export async function updatePassword(req,res) {

    const token = req.cookies.token;
    if(!token){

        res.status(403).json({"response":"Нет доступа"});
        return
    }
    
    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    const userId = decodeToken(token).id;
    if(!userId){

        res.status(403).json({"response":"Нет доступа"});
        return
    }

    try {
        const clientData = req.body;

        const user = await User.findOne({where:{id:userId}});
        if(!user){

            res.status(400).json({response:"Такого юзера не существует"});
            return;
        }

        const isPasswordCorrect = await comparePassword(clientData.currentPassword,user.hash);
        if(!isPasswordCorrect){

            res.status(400).json({response:"Оригинальный пароль не совпадает"});
            return;
        }
        const hash = await hashPassword(clientData.newPassword);
        user.set({hash:hash});
        await user.save();
        res.status(200).json({"response":"Профиль успешно обновлён"});
    } 

    catch (error) {

        res.status(500).json({response:"Server error"});
        return;
    }
}

