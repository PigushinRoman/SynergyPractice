import multer from "multer";

const storage = multer.diskStorage({
    
    destination:(_,__,callback)=>{
        callback(null,"./public/upload");
    },

    filename:(_,filename,callback)=>{
        callback(null,`${Date.now()}-${filename.originalname}`);
    }
});

export const upload = multer({storage,
    fileFilter:(req,file,cb)=>{
        const fileTypeValidation = ['image/jpg','image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/bmp', 'image/svg+xml','application/pdf'];
        
        if (fileTypeValidation.includes(file.mimetype)) {
          cb(null, true);
        } else {
          cb(null, false);
        }
    }
});