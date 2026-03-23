import { decodeToken } from "../utils/authentificationHelpers.js";

export async function uploadFile(req,res,next) {

    if(req.file){
        
        req.imageUrl = `http://127.0.0.1:3000/public/uploads/${req.file.filename}`;
    }
    if(req.files)
    {
        req.files.forEach(file => {
            file.formattedPath = `http://127.0.0.1:3000/public/uploads/${file.filename}`;
        });
    }
    else{
        console.log("No image")
    }
    next();
}

export async function chechIfAuth(req,res) {

    if(!req.body){

        res.status(400).json({response:"400 - Bad request"});
        return;
    }

    const check = decodeToken(req.body.token);
    res.json({response:check});
    return;
}