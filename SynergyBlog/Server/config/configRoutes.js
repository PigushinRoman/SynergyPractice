import { userRoutes } from "../routes/user.js";
import { utilsRoutes } from "../routes/public.js";
import {userSubcription} from "../routes/userSubscriptions.js"
import { postRoutes } from "../routes/post.js";
import { accessRequestRoutes } from "../routes/postAccess.js";
import {commentaryRoutes} from "../routes/commentary.js"

export function configRouter(router)
{
    
    userRoutes(router);
    utilsRoutes(router);
    userSubcription(router);
    postRoutes(router);
    accessRequestRoutes(router);
    commentaryRoutes(router);

    router.all(/(.*)/,(req,res)=>{
        res.json({
            route:req.originalUrl,
            status: 404,
        })
    })
}