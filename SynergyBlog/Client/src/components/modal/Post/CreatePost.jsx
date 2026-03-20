import {useState } from "react";
import "./CreatePost.css";

export function CreatePost({modalState,refetchPosts})
{   
    const [isOpen, setOpen] = modalState;
    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [image,setImage] = useState(null);
    const [imagePreview,imageSetPreview] = useState(null);
    const [tags,setTags] = useState("");
    const [access,setAccess] = useState("public");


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
                        <h2>Добавить пост</h2>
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
                                <label htmlFor="titile">Заголовок*:</label><br/>
                                <input type="text" name="titile" id="titile" value={title} onChange={e=>setTitle(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="post-body">Тело поста*:</label><br/>
                                <input type="text" name="post-body" id="post-body" value={content} onChange={e=>setContent(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="tags">Теги:</label><br/>
                                <input type="text" name="tags" id="tags" value={tags} onChange={e=>setTags(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="fname">Доступ*:</label><br/>
                                <select name="accessPost" id="access" onChange={(e)=>setAccess(e.target.value)} value={access}>
                                    <option value="public">Публичный</option>
                                    <option value="private">По запросу</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="button-wrapper">
                        <button onClick={()=>{postCreation(title,content,tags,image,access,{
                            closeModal:setOpen,
                            setOpen:setOpen,
                            setTitle:setTitle,
                            setContent:setContent,
                            setTags:setTags,
                            setImage:setImage,
                            refetch:refetchPosts
                    })}}>Добавить</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function postCreation(title,content,tags,image,access,callbacks)
{
    const postData = {};
    if(image)
    {
        const data = new FormData();
        data.append("image",image);
        const imageUploadResponse = await fetch("http://127.0.0.1:3333/public/upload",{
            method:"POST",
            body:data
        });

        const imageUrl = await imageUploadResponse.json();
        postData["posterUrl"] = `http://127.0.0.1:3333${imageUrl.url}`;
    }

    if(title.length > 0 && content.length > 0)
    {
        postData["title"] = title;
        postData["content"] = content;
        postData["postType"] = access;
        if(tags.length > 0)
        {
            postData["tags"] = tags;
        }
        
        const response = await fetch("http://127.0.0.1:3333/post",{
            method:"POST",
            credentials:"include",
            headers: {
              "Content-Type": "application/json",
            },
            body:JSON.stringify(postData)
        });

        if(!response.status === 200)
        {
            console.log("Ошибка")
        }
        if(response.status === 200){
            callbacks.setOpen(false);
            callbacks.setTitle("");
            callbacks.setContent("");
            callbacks.setTags("");
            callbacks.setImage(null);
            callbacks.refetch && callbacks.refetch();
        }
    }
}