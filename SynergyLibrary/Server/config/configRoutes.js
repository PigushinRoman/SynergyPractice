import { publicRouter } from "../routes/public.js";
import { userRouter } from "../routes/user.js";
import { bookRouter } from "../routes/book.js";
import {purchaseRouter} from "../routes/purchase.js"


export function configRouter(router)
{
    bookRouter(router);
    userRouter(router);
    publicRouter(router);
    purchaseRouter(router);


    router.all(/(.*)/,(req,res)=>{
        res.json({
            route:req.originalUrl,
            status: 404,
        })
    })
}