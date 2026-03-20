//Загрузка картинок для аватаров и постов

export async function fileUpload(req,res) {
    console.log(req.file)
    if(!req.file){
        
        res.status(400).json({response:"400 - Bad request"});
        return;
    }
    res.json({
        url: `/uploads/${req.file.filename}`
    })
}