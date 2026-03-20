import { handleValidationErrors } from "../utils/errorHandler.js";
import { decodeToken } from "../utils/authentificationHelpers.js";
import { Book } from "../models/Book.js";
import { User } from "../models/User.js";

export async function addBook(req,res) {

    console.log(`Before validation = ${req}`);

    const validationErrors = handleValidationErrors(req);
    console.log(validationErrors);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    console.log(`After validation = ${req}`);

    try {
        
        const bookData = req.body;
        const data = await Book.create(bookData);
        res.status(200).send(data.id);

    } catch(error) {
        console.log(error);
        res.status(500).json({
            response:"Server error"
        })
    }
}

export async function setBook(req,res) {

    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    try {
        
        const bookId = req.body.id;
        const bookData = req.body;
        const book = await Book.findOne({where:{
            id:bookId
        }});

        console.log(req.body)

        bookData && book.set(bookData);
        await book.save();
        res.status(200).json({response:"Edited"})

    } catch (error) {
        
        console.log(error);
        res.status(500).json({
            response:"Server error"
        })
    }


}

export async function getBook(req,res) {

    const validationErrors = handleValidationErrors(req);
    if(validationErrors){

        res.status(400).json({
            response:"Validation error",
            errors:validationErrors
        });
        return;
    }

    try {
        
        const bookId = req.body.id;
        const book = await Book.findOne({where:{
            id:bookId
        }});

        if(!book)
        {
            res.status(200).json({response:"Не найдено"});
            return;
        }

        if(book.isActive)
        {
            const {author,bookName,bookContentUrl,bookPosterUrl} = book;
            res.status(200).json({author,bookName,bookContentUrl,bookPosterUrl});
            return;
        }

        if(book && (req.user && req.user.userType === "admin"))
        {
            const {author,bookName,bookContentUrl,bookPosterUrl,buyTimes} = book;
            res.status(200).json({author,bookName,bookContentUrl,bookPosterUrl,buyTimes});
            return;
        }

        res.status(404).json({response:"Не найдено"})

    } catch (error) {
        
        console.log(error);
        res.status(500).json({
            response:"Server error"
        })
    }
}

export async function getBooks(req,res) {

    const token = req.cookies.token;
    let userId = null;
    let user = null;
    if(token)
    {
        userId = decodeToken(token).id
    }
    if(userId)
    {
        user = await User.findOne({where:{id:userId}})
    }

    try {
    
        const book = await Book.findAll();
        const bookArray = book.map(book=>{
            const {id,author,bookName,bookContentUrl,bookPosterUrl,yearOfProduction,isActive,price,genre,buyTimes} = book;
            if(user && user.userType === "admin")
            {
                return {id,author,bookName,bookContentUrl,bookPosterUrl,yearOfProduction,isActive,price,genre,buyTimes}
            }
            return {id,author,bookName,bookContentUrl,bookPosterUrl,yearOfProduction,isActive,price,genre}
        })

        if(!book)
        {
            res.status(200).json({response:"Не найдено"});
            return;
        }

        if(book && (user && user.userType === "admin"))
        {
            res.status(200).json(bookArray);
            return;
        }

        const books = bookArray.filter(book=>book.isActive === true)
        res.status(200).json(books);
        return;

    } catch (error) {
        
        console.log(error);
        res.status(500).json({
            response:"Server error"
        })
    }
    
}