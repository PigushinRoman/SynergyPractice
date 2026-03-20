import { fileUpload } from "../controllers/public.js";
import { upload } from "../utils/fileUploader.js";

export function publicRouter(router)
{
    router.post("/public/upload",upload.single("image"),(req,res)=>fileUpload(req,res));
    return;
}