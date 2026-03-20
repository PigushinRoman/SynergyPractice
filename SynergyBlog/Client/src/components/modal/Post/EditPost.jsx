import {useState } from "react";
import "./CreatePost.css";

export function EditPost({data,modalState,refetchPosts})
{   
    const [isOpen, setOpen] = modalState;
    const [title,setTitle] = useState(data.title || "");
    const [content,setContent] = useState(data.content || "");
    const [image,setImage] = useState(null);
    const [imagePreview,imageSetPreview] = useState(data.posterUrl || "");
    const [tags,setTags] = useState(data.tags || "");
    const [access,setAccess] = useState(data.postType || "");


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
                        <h2>Редактировать пост</h2>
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
                        <button onClick={()=>{postCreation(data.id,title,content,tags,image,access,{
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

async function postCreation(postId,title,content,tags,image,access,callbacks)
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

    if(title.length > 0 && content.length > 0 && access)
    {
        postData["postId"] = postId;
        postData["title"] = title;
        postData["content"] = content;
        postData["postType"] = access;
        if(tags.length > 0)
        {
            postData["tags"] = tags;
        }
        
        await fetch("http://127.0.0.1:3333/post",{
            method:"PUT",
            credentials:"include",
            headers: {
              "Content-Type": "application/json",
            },
            body:JSON.stringify(postData)
        });
        console.log(callbacks.refetch)
        callbacks.refetch && callbacks.refetch();
        callbacks.setOpen(false);
    }
}