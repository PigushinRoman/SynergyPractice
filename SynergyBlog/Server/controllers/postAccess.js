import { PostAccess } from "../models/PostAccess.js";
import { Post } from "../models/Post.js";
import { handleValidationErrors } from "./helpers/errorHandler.js";
import { decodeToken } from "./helpers/authentificationHelpers.js";

export async function createAccessRequest(req,res) {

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

    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }
    
    try {

        const postId = req.body.postId;
        const post = await Post.findOne({
            where:{id:postId}
        });
        console.log(post)
        if(!post)
        {
            res.status(200).json({
            response:"Запрос по посту не найден",
            });
            return;
        }
        
        await PostAccess.create({postAuthor:post.author, grantedAccessForId: userId, postId: postId });
        res.status(200).json({response:"Запрос отправлен"})
    } 
    
    catch (error) {

        res.status(500).json({response:"Server error"});
        return;
    }
}

export async function acceptAccessRequest(req,res) {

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

    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    try {
        
        const postId = req.body.postId;
        const postRequest = await PostAccess.findOne({
            where:{
                postId:postId
            }
        });

        if(!postRequest)
        {
            res.status(400).json({response:"Bad request"});
            return;
        }

        postRequest.set({
            status:"approved"
        })

        await postRequest.save();
        res.status(200).json({response:"Запрос подтверждён"})

    } 
    
    catch (error) {

        res.status(500).json({response:"Server error"});
        return;
    }
    
}

export async function getRequests(req,res) {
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

        const requests = await PostAccess.findAll({
            where:{
                postAuthor:userId,
                status:"new"
            }
        });
        console.log(requests)
        if(!requests || requests.length <= 0)
        {
            res.status(200).json({data:[]});
            return;
        }
        res.status(200).json(requests);
        return;
    } 
    
    catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}

export async function declineAccessRequest(req,res) {
    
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

    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    try {
        
        const requestId = req.body.requestId;
        await PostAccess.destroy({
            where:{
                id:requestId,
                postAuthor:userId
            }
        });

        res.status(200).response({response:"Успешный отказ"});
        return;
    } 
    
    catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}