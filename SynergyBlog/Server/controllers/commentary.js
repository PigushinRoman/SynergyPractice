
import { decodeToken } from "./helpers/authentificationHelpers.js";
import { handleValidationErrors } from "./helpers/errorHandler.js";
import { Comment } from "../models/Comment.js";

export async function createComment(req,res) {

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
        
        const {postId,content} = req.body;

        await Comment.create({
            author:userId,
            postId:postId,
            content:content
        });

        res.status(200).json({
            response:"Комментарий добавлен"
        });
        return;
    } 
    
    catch (error) {

        console.log(error);
        res.status(500).json({response:"Server error"});
        return;
    }
    
}

export async function getCommentary(req,res) {
    
    if(!req.body.postId)
    {
        res.status(400).json({
            response:"Validation error",
            error: "Не указан id поста"
        });
        return;
    }

    const postId = req.body.postId;

    try {
        
        const comments = await Comment.findAll({
            where:{
                postId:postId
            },
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({data:comments});
        return;
    } 
    
    catch (error) {

        console.log(error);
        res.status(500).json({response:"Server error"});
        return;
    }
}

export async function removeComment(req,res) {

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

    if(!req.res.commentId)
    {
        res.status(400).json({
            response:"Validation error",
            error: "Не указан id комментария"
        });
        return;
    }
    const commentId = req.body.commentId;

    try {
        
        const post = await Comment.findOne({
            where:{
                id:commentId,
                author:userId
            }
        });

        if(!post)
        {
            res.status(203).json({
                response:"Ничего не изменилось"
            });
            return;
        }

        await post.destroy();
        res.status(200).json({
            response:"Комментарий удалён"
        })
        return;

    } 
    
    catch (error) {
        
        console.log(error);
        res.status(500).json({response:"Server error"});
        return;
    }
    
}