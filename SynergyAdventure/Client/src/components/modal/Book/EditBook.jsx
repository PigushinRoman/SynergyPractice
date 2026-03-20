import {useState } from "react";
import "./CreatePost.css";

export function EditBookModal({data,modalState})
{   
    const [isOpen, setOpen] = modalState;
    const [author,setAuthor] = useState(data.author || "");
    const [bookName,setContent] = useState(data.bookName || "");
    const [bookLink,setbookLink] = useState(data.bookContentUrl || "");
    const [releaseDate,setReleaseDate] = useState(data.yearOfProduction || "");
    const [access,setAccess] = useState(data.isActive);
    const [genre,setGenre] = useState(data.genre);
    const [price,setPrice] = useState(data.price);

    const [image,setImage] = useState(null);
    const [imagePreview,imageSetPreview] = useState(data.bookPosterUrl || "");
    


    function handleFileChange(event)
    {
        const file = event.target.files[0];
        setImage(file);

        if(file)
        {
            const previewUrl = URL.createObjectURL(file);
            imageSetPreview(previewUrl);
        }
    }


    return(
            isOpen ?
            <div className="modal-background">
                <div className="modal">
                    <div className="flex-between">
                        <h2>Редактировать книгу</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <div className="modal-left">
                            <span>Постер*:</span>
                            <div className="image-show">
                                <img src={imagePreview ? imagePreview : "/"} alt="" className="preview-image"/>
                            </div>
                            <input type="file" id="file" onChange={e=>{handleFileChange(e)}}/>
                        </div>
                        <div className="modal-right">
                            <div className="controll">
                                <label htmlFor="titile">Название книги:</label><br/>
                                <input type="text" name="titile" id="titile" value={author} onChange={e=>setAuthor(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="post-body">Автор:</label><br/>
                                <input type="text" name="post-body" id="post-body" value={bookName} onChange={e=>setContent(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="post-body">Жанр:</label><br/>
                                <input type="text" name="post-body" id="post-body" value={genre} onChange={e=>setGenre(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="tags">Ссылка на книгу(PDF):</label><br/>
                                <input type="text" name="tags" id="tags" value={bookLink} onChange={e=>setbookLink(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="tags">Дата выхода книги:</label><br/>
                                <input type="text" name="tags" id="tags" value={releaseDate} placeholder="Формат: ДД-ММ-ГГГГ" onChange={e=>setReleaseDate(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="tags">Цена:</label><br/>
                                <input type="text" name="tags" id="tags" value={price} placeholder="Формат: ДД-ММ-ГГГГ" onChange={e=>setPrice(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="isActive">Доступна к покупке:</label>
                                <input className="checkbox" type="checkbox" name="isActive" id="isActive" checked={access} onChange={()=>{setAccess(prev=>!prev)}}/>
                            </div>
                        </div>
                    </div>
                    <div className="button-wrapper">
                        <button onClick={()=>{postCreation(data,{
                            id:data.id,
                            author:author,
                            bookName:bookName,
                            bookContentUrl:bookLink,
                            bookPosterUrl:image,
                            yearOfProduction:releaseDate,
                            genre:genre,
                            price:price,
                            isActive:access

                        })}}>Редактировать</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function postCreation(data,postData)
{
    const dataToSend = {};

    if(postData.image)
    {
        const data = new FormData();
        data.append("image",postData.image);
        const imageUploadResponse = await fetch("http://127.0.0.1:3333/public/upload",{
            method:"POST",
            body:data
        });

        const imageUrl = await imageUploadResponse.json();
        dataToSend["bookPosterUrl"] = `http://127.0.0.1:3333${imageUrl.url}`;
    }

    dataToSend["id"] = postData.id;
    (postData.author !== data.author) ? dataToSend["author"] = postData.author : 0;
    (postData.genre !== data.genre) ? dataToSend["genre"] = postData.genre : 0;
    (postData.yearOfProduction !== data.yearOfProduction) ? dataToSend["yearOfProduction"] = postData.yearOfProduction : 0;
    (postData.bookContentUrl !== data.bookContentUrl) ? dataToSend["bookContentUrl"] = postData.bookContentUrl : 0;
    (postData.price !== data.price) ? dataToSend["price"] = postData.price : 0;
    (postData.bookName !== data.bookName) ? dataToSend["bookName"] = postData.bookName : 0;
    (postData.isActive !== data.isActive) ? dataToSend["isActive"] = postData.isActive : 0;

    await fetch("http://127.0.0.1:3333/book",{
        method:"PUT",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        },
        body:JSON.stringify(dataToSend)
    });
    window.location.assign('/');
}