import { verifyToken } from "./helpers/authentificationHelpers.js";

export async function uploadFile(req,res) {
    if(!req.file){
        
        res.status(400).json({response:"400 - Bad request"});
        return;
    }

    res.json({
        url: `/public/uploads/${req.file.filename}`
    })
}

export async function chechIfAuth(req,res) {
    if(!req.body){

        res.status(400).json({response:"400 - Bad request"});
        return;
    }

    const check = verifyToken(req.body.token);
    res.json({response:check});
    return;
}