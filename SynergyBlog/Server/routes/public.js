import { upload } from "../controllers/helpers/fileUploader.js";
import { uploadFile } from "../controllers/public.js";

//Загрузка картинок для аватаров и постов
export function utilsRoutes(router)
{
    router.post("/public/upload",upload.single("image"),uploadFile);
}   