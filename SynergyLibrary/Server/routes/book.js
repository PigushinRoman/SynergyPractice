import { addBook,getBook,getBooks,setBook } from "../controllers/book.js";
import { bookCreateValidation,getBookValidation} from "../validation/bookValidation.js";

export function bookRouter(router)
{
    router.post("/book",bookCreateValidation,(req,res)=>addBook(req,res));
    router.post("/book/get",getBookValidation,(req,res)=>getBook(req,res));
    router.put("/book",getBookValidation,(req,res)=>setBook(req,res));
    router.get("/books",(req,res)=>getBooks(req,res))
    return;
}