import { Op, fn,col } from "sequelize";

import { Post } from "../models/Post.js";
import { Comment } from "../models/Comment.js";
import { User } from "../models/User.js";
import { PostAccess } from "../models/PostAccess.js";

import { UserSubcription } from "../models/UserSubscription.js";
import { decodeToken } from "./helpers/authentificationHelpers.js";
import { handleValidationErrors } from "./helpers/errorHandler.js";


export async function createPost(req,res) {
    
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
        const postData = {author:userId, ...req.body};
        console.log(postData);
        await Post.create(postData);
        res.json({
            "response":"Пост создан"
        })
    }
        
    catch (error) {
        console.log(error);
        res.status(500).json({response:"Server error"});
        return;
    }
    
}


//В боди ожидается postId
export async function updatePost(req,res) {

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

        //Фильтруем данные что будем обновлять
        const {author,id,postId,...filteredData} = req.body;

        const post = await Post.findOne({ where:{ id: postId, author: userId }});
        if(!post)
        {
            res.status(400).json({"response":"Bad request"});
        return
        }

        post.set(filteredData);
        await post.save();

        res.json({
            "response":"Пост обновлён"
        })
    }
        
    catch (error) {
        console.log(error);
        res.status(500).json({response:"Server error"});
        return;
    }

}


//Не забыть потом добавить проверку на то если у юзера доступ к посту(если он скрытый)
export async function getPostById(req,res) {
    
    if(!req.params.id)
    {
        res.status(404).json({response:"Not Found"});
        return;
    }
    
    const postId = req.params.id;
    try {
        const post = await Post.findOne({
            where:{id:postId},
            attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('createdAt')), 'formattedCreatedAt']
                ]
            }
        });
        if(!post){

            res.status(404).json({response:"Not Found"});
            return;
        }

        if(post.postType === "hidden")
        {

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

            const access = await PostAccess.findOne({
                where:{
                    grantedAccessForId: userId,
                    postId:postId,
                    status:"approved"
                }
            });
            if(!access)
            {
                res.status(200).json({data:"Нет доступа к посту, запросите у автора"});
                return;
            }
        }
        post.increment("views");

        //Достаём комментарии
        const comments = await Comment.findAll({
            where:{
                postId:postId
            },
            attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('Comment.createdAt')), 'formattedCreatedAt']
                ]
            },
            include: [
              {
                as:"CommentCreator",
                model: User,
                attributes: ['fullname','avatar_url'], // или любые другие поля, например, 'name'
              }
            ],
            order: [['createdAt', 'DESC']]
            });
        const author = await User.findOne({
            where:{
                id:post.author
            },
            attributes:["fullname"]
        })
        post.createdAt = 

        res.json({data:{post,comments,author}});
        return;
        } 
        
    catch (error) {

        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}


export async function deletePost(req,res) {
    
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

    if(!req.params.id)
    {
        res.status(400).json({"response":"Bad request"});
        return
    }
    const postId = req.params.id;

    try {
        
        const post = await Post.findOne({where:{id:postId,author:userId}});
        if(!post)
        {
            res.status(404).json({"response":"Not found"});
            return
        }

        await post.destroy();
        res.status(200).json({
            "response":"Пост удалён"
        });
    } 
    
    catch (error) {
        console.log(error);
        res.status(500).json({response:"Server error"});
        return;
    }
};


export async function getAllPosts(req,res) {

    const tag = req.query.tag;
    const whereCondition = {
        postType:"public"
    }

    if(tag)
    {
        whereCondition["tags"] = {
                [Op.like]: `%%${tag}%%`
        }
    }

    try {
        const posts = await Post.findAll({
            where:whereCondition,
            attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('Post.createdAt')), 'formattedCreatedAt']
                ]
            },
            include:{
                as:"PostCreator",
                model:User,
                attributes:["fullname"]
            },
            
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            data:posts
        })

    } 
    
    catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
}

//Получаем только публичные посты
export async function getUserPosts(req,res) {

    if(!req.params.id)
    {
        res.status(400).json({
            response:"Bad request"
        });
        return;
    }

    try {

        const tag = req.query.tag;
        const whereCondition = {
            author:req.params.id
        }
        if(tag)
        {
            whereCondition["tags"] = {
                    [Op.like]: `%%${tag}%%`
            }
        }


        let posts = await Post.findAll({where:whereCondition,attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('Post.createdAt')), 'formattedCreatedAt']
                ]
            },
            include:{
                as:"PostCreator",
                model:User,
                attributes:["fullname"]
            },
            order: [['createdAt', 'DESC']]
        });

        const userId = decodeToken(req.cookies.token).id;
        if(!userId)
        {
            posts.filter(post=>post.postType === "public");
        }
        if(userId && userId != req.params.id)
        {
            posts = posts.map(post=>post.dataValues)
            const hiddenPostsIds = posts.filter(post=>post.postType === "private").map(post => post.id);
            const userHasAccessTo = await PostAccess.findAll({
                where:{
                    grantedAccessForId: userId,
                    postId:hiddenPostsIds,
                    status:"approved"
                }
            });
            const haveAccessToIds = userHasAccessTo.map(post=>post.postId);
            const filteredHidden = hiddenPostsIds.filter(id => !haveAccessToIds.includes(id));
            posts.forEach((post,index)=>{
                if(filteredHidden.includes(post.id))
                {
                    posts[index] = {
                        id:post.id,
                        isHidden:true
                    }
                }
            })
        }

        res.status(200).json({
            data:posts
        });
        return;
    } 
    
    catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
};

export async function getAuthorPosts(req,res) {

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

    const tag = req.query.tag;
    const whereCondition = {

        author:userId,
    }

    if(tag)
    {
        whereCondition["tags"] = {
                [Op.like]: `%%${tag}%%`
            }
    }

    try {
        const posts = await Post.findAll({
            where:whereCondition,
            attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('Post.createdAt')), 'formattedCreatedAt']
                ]
            },
            include:{
                as:"PostCreator",
                model:User,
                attributes:["fullname"]
            },
            
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            data:posts
        })

    } 
    
    catch (error) {
        console.log(error)
        res.status(500).json({response:"Server error"});
        return;
    }
};

//Получаем посты определенного юзера - включая скрытые
//TODO: добавить фильтрацию hidden постов чтобы не отправлять данные по ним на клиент
export async function getPostsBySubscription(req,res) {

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

        
        let userSubscriptions = await UserSubcription.findAll({where:{subscriberId:userId},attributes: ["subscribedToId"]});
        userSubscriptions = userSubscriptions.map(sub=>{return sub.subscribedToId});
        console.log(userSubscriptions)
        let posts = await Post.findAll({where:{author:userSubscriptions},attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('Post.createdAt')), 'formattedCreatedAt']
                ]
            },
            include:{
                as:"PostCreator",
                model:User,
                attributes:["fullname"]
            },
            order: [['createdAt', 'DESC']]
        });
        posts = posts.map(post=>post.dataValues)
            const hiddenPostsIds = posts.filter(post=>post.postType === "private").map(post => post.id);
            const userHasAccessTo = await PostAccess.findAll({
                where:{
                    grantedAccessForId: userId,
                    postId:hiddenPostsIds,
                    status:"approved"
                }
            });
            const haveAccessToIds = userHasAccessTo.map(post=>post.postId);
            const filteredHidden = hiddenPostsIds.filter(id => !haveAccessToIds.includes(id));
            posts.forEach((post,index)=>{
                if(filteredHidden.includes(post.id))
                {
                    posts[index] = {
                        id:post.id,
                        isHidden:true
                    }
                }
            })

        res.status(200).json({
            data:posts
        });
        return;
        
    } 
    
    catch (error) {
        
        res.status(500).json({response:"Server error"});
        return;
    }
    
}

//Получаем список тегов
export async function getPostsTags(req,res) {

    try {
        
        const tags = await Post.findAll({
            where:{
                tags: {
                    [Op.ne]:null
                }
            },
            attributes:["tags"],
            limit:5,
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            data:tags
        })
        return;
        } 
    
    catch (error) {

        res.status(500).json({response:"Server error"});
        return;
    }
}

export async function getPostsByTag(req,res) {

    if(!req.params.tags || Array.isArray(req.params.tags))
    {
        res.status(400).json({"validationError":"Список тегов пустой"});
        return;
    }

    try {

        const tagsArray = req.params.tags.split(',');

        const whereCondition = {
            postType: "public",
            [Op.or]: tagsArray.map(tag => ({
              tags: {
                [Op.like]: `%%${tag}%%`
              }
            }))
        };
        
        const posts = await Post.findAll({
            where:whereCondition,
            attributes:{
                include:[
                    [fn('strftime', '%d.%m.%Y %H:%M', col('Post.createdAt')), 'formattedCreatedAt']
                ]
            },
            include:{
                as:"PostCreator",
                model:User,
                attributes:["fullname"]
            },
            
            order: [['createdAt', 'DESC']]
        });

        res.status(200).json({
            data:posts
        })
        return;
        } 
    
    catch (error) {
        
        res.status(500).json({response:"Server error"});
        return;
    }
    
}