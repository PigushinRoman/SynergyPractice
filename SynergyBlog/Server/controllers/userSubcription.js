import { UserSubcription } from "../models/UserSubscription.js";
import { User } from "../models/User.js";
import { handleValidationErrors } from "./helpers/errorHandler.js";
import { decodeToken } from "./helpers/authentificationHelpers.js";

//На подумать: может стоит вынести проверки токена и валидаций в отдельный хелпер?

export async function userSubscribe(req,res){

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
    };

    const subscriberId = decodeToken(token).id;
    const subcribedToId = req.body.subscribeToUserId
    if(!subscriberId || !subcribedToId){
        console.log("here")
        res.status(400).json({"response":"Bad request"});
        return
    }

    try {

        //Таким образом проверяю что пара юзеров вообще существует. На моём текущем месте работы самый опытный разраб сказзал, что возвращать ответ из catch это плохо решение и лучше добавить больше проверок в контроллер.  
        const users = await User.findAll({where:{id:[subscriberId,subcribedToId]}});
        if(users.length === 0 || users.length === 1)
        {
            res.status(400).json({"response":"Bad request"});
            return
        }

        //Проверяю нет ли существующей подписки
        const isAlreadyHasSubscrition = await UserSubcription.findAll({where:{
            subscriberId:subscriberId,
            subscribedToId:subcribedToId
        }});
        
        if(isAlreadyHasSubscrition.length > 0)
        {
            res.status(203).json({"response":"Уже подписан"});
            return
        }

        //Создаём запись о подписке
        await UserSubcription.create({
            subscriberId:subscriberId,
            subscribedToId:subcribedToId
        })

        //Обновляю счётчик подписчиков у того на кого подписались
        await User.increment("subscribers",{where:{id:subcribedToId}});

        res.json({"response":"Успешная подписка"})
        return;
    } 

    catch (error) {
        res.status(500).json({response:"Server error"}) 
        return;
    }
};

export async function userUnsubcribe(req,res) {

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
    };

    const subscriberId = decodeToken(token).id;
    const subcribedToId = req.body.subscribeToUserId
    if(!subscriberId || !subcribedToId){

        res.status(200).json({"response":"Can't subscribe to yourself"});
        return
    }

    try {
        
        const subscribe = await UserSubcription.findOne({where:{
            subscriberId:subscriberId,
            subscribedToId:subcribedToId
        }});

        if(!subscribe)
        {
            res.status(400).json({"response":"Bad request"});
            return
        }

        await subscribe.destroy();
        await User.decrement("subscribers",{where:{id:subcribedToId}});
        res.status(200).json({
            "response":"Успешная отписка"
        });
        return;
    } 
    
    catch (error) {
        console.log(error);
        res.status(500).json({response:"Server error"}) 
        return;
    }
}