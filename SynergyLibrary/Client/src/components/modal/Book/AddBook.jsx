import {useState } from "react";
import "./CreatePost.css";

export function AddBookModal({modalState})
{   
    const [isOpen, setOpen] = modalState;
    const [author,setAuthor] = useState("");
    const [bookName,setContent] = useState("");
    const [bookLink,setbookLink] = useState("");
    const [releaseDate,setReleaseDate] = useState("");
    const [access,setAccess] = useState(false);
    const [genre,setGenre] = useState("");
    const [price,setPrice] = useState(0);

    const [image,setImage] = useState(null);
    const [imagePreview,imageSetPreview] = useState(null);
    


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
                        <h2>Добавить книгу(Все поля обязательны к заполнению)</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <div className="modal-left">
                            <span>Постер:</span>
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
                        <button onClick={()=>{bookAdding({
                            author:author,
                            bookName:bookName,
                            bookContentUrl:bookLink,
                            bookPosterUrl:image,
                            yearOfProduction:releaseDate,
                            genre:genre,
                            price:price,
                            isActive:access

                        })}}>Добавить</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function bookAdding(postData)
{
    const dataToSend = {};

    if(postData.bookPosterUrl)
    {
        const data = new FormData();
        data.append("image",postData.bookPosterUrl);

        for (const pair of data.entries()) {
  console.log(pair[0], pair[1]);
}

        const imageUploadResponse = await fetch("http://127.0.0.1:3333/public/upload",{
            method:"POST",
            body:data
        });

        const imageUrl = await imageUploadResponse.json();
        dataToSend["bookPosterUrl"] = `http://127.0.0.1:3333${imageUrl.url}`;
    }

    dataToSend["author"] = postData.author;
    dataToSend["genre"] = postData.genre;
    dataToSend["yearOfProduction"] = postData.yearOfProduction;
    dataToSend["bookContentUrl"] = postData.bookContentUrl;
    dataToSend["price"] = postData.price;
    dataToSend["bookName"] = postData.bookName;
    dataToSend["isActive"] = postData.isActive;

    await fetch("http://127.0.0.1:3333/book",{
        method:"POST",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        },
        body:JSON.stringify(dataToSend)
    });
    // window.location.assign('/');
}