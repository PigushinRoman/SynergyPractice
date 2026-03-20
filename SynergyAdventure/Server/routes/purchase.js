import {createPurchase,userPurchases,purchasedBooks} from "../controllers/purchace.js";

export function purchaseRouter(router)
{
    router.post("/book/buy",(req,res)=>createPurchase(req,res));
    router.get("/book/purchases",(req,res)=>userPurchases(req,res));
    router.get("/book/purchased",(req,res)=>purchasedBooks(req,res))
    return;
}