import multer from "multer";


//Определяет хранилище для загружаемых файлов
const storage = multer.diskStorage({
    
    destination:(_,__,callback)=>{
        callback(null,"./public");
    },
    //В колбеке генерирутся имя файла, всегда будет уникальным. Возможно стоит погуглить и узнать нельзя ли как нибудь проверить что картинки точно одиннаковые и не сохранять дубликаты...
    filename:(_,filename,callback)=>{
        callback(null,`${Date.now()}-${filename.originalname}`);
    }
});

export const upload = multer({storage});