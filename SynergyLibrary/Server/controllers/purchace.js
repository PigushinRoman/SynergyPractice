import { User } from "../models/User.js";
import {Purchase} from "../models/Purchase.js"
import { decodeToken } from "../utils/authentificationHelpers.js";
import { Book } from "../models/Book.js";
import { where } from "sequelize";

export async function createPurchase(req,res) {
    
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

    if(!req.body.bookId)
    {
        res.status(400).json({response:"Bad request"});
        return;
    }
    const bookId = req.body.bookId;

    const user = await User.findOne({
        where:{
            id:userId
        }
    });
    if(!user)
    {
        res.status(400).json({response:"Bad request"});
        return;
    }

    const checkIfAlreadyPurchase = await Purchase.findOne({
        where:{
            buyerId:userId,
            bookId:bookId,
            status:"paid"
        }
    })

    if(checkIfAlreadyPurchase)
    {
        res.status(400).json({response:"Already byed"});
        return;
    }

    try {
        const purchase = await Purchase.create({
            buyerId:userId,
            bookId:bookId,
            status:"paid"
        });
        res.status(200).send({});

        await Book.increment("buyTimes",{
            by:1,
            where:{id:bookId}
        })
    } catch (error) {
        console.log(`PURCHASE CONTROLLER -> ${error}`)
        res.status(500).json({response:"Server error"});
        return;
    }

}

export async function userPurchases(req,res) {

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

    try {

        const books = await Purchase.findAll({
            where:{
                buyerId:userId,
                status:"paid"
            }
        });
        const returnData = books.map(book=>book.bookId);
        console.log(returnData);
        res.status(200).json(returnData);
    } 
    
    catch (error) {
        
    }
    
}

export async function purchasedBooks(req,res) {
    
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

    try {

        let booksIds = await Purchase.findAll({
            where:{
                buyerId:userId,
                status:"paid"
            }
        });
        booksIds = booksIds.map(book=>book.bookId);

        const books = await Book.findAll({
            where:{
                id:booksIds
            }
        });

        res.status(200).json(books)

    } 
    
    catch (error) {
        
    }
}