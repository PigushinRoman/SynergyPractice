import "./post.css"
import { Link } from "react-router";
import {getViewsCorrect} from "../../../utils/utils.js"
import { EditPost } from "../../modal/Post/EditPost.jsx";
import { useState } from "react";

export function Post({data,isLoad,controlls,refetch})
{

  const [isEditModalOpen,setModalOpen] = useState(false);

    if(isLoad)
    {
      return(<div className="post-container" style={{"minHeight":"286px"}}>
        <div className="left" style={{"backgroundColor":"rgba(128, 128, 128, 0.115)"}}></div>
        <div className="right" style={{"backgroundColor":"rgba(128, 128, 128, 0.115)"}}></div>
      </div>)
    }
    
    const tags = data.tags && data.tags.replaceAll(" ","").split(",");
    const viewsExponation = getViewsCorrect(data.views);
    return (
      <div className="post-container" key={data.id} >
          <div className="left">
            {data.posterUrl ? <img src={data.posterUrl}/> : <div className="poster-placeholder"></div>}
          </div>
          <div className="right">
            {
              data.isHidden
              ?<div className="upper">
                <h1>Скрытый пост</h1>
                <div className="controlls-wrapper">
                  <button onClick={()=>sendRequestToHiddenPost(data.id)} className="special">Попросить доступ у автора</button>
                </div>
              </div>
              :<div className="upper">
              <h1>{data.title}</h1>
              <p className="meta-data">{<Link to={`/profile/${data.author}`}>{data.PostCreator.fullname}</Link>} {`/ ${data.formattedCreatedAt} / ${data.views} ${viewsExponation}`}</p>
              <p className="description">{data.description}</p>
              <p className="link-to-page"><Link to={`/post/${data.id}`}>Читать далее...</Link></p>
            </div>
            }
            <div className="bottom">
              {
               controlls
               ?<div className="controlls-wrapper">
                 <button onClick={()=>removeHandle(data.id,refetch)}>Удалить</button>
                 <EditPost modalState={[isEditModalOpen,setModalOpen]} refetchPosts={refetch} data={data}/>
                 <button onClick={()=>{setModalOpen(true)}}>Редактировать</button>
               </div>
               :<div className="tags">
                <div className="tag-container">
                {
                  data.isHidden || tags.map((elem,index)=><Link className="tag-link" to={`?tag=${elem}`} key={index}>#{elem}</Link>)
                }
                </div>
            </div>
            }
          </div>
        </div>
      </div>
    )
}

async function removeHandle(id,refetch)
{
  const url = `http://127.0.0.1:3333/post/${id}`;
  const obj = {
    method:"DELETE",
    credentials:"include",
  };
  await fetch(url,obj);
  refetch();
}

async function sendRequestToHiddenPost(postId) {

  const postData = {
    postId:postId
  };

  await fetch("http://127.0.0.1:3333/postRequests",{
      method:"POST",
      credentials:"include",
      headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(postData)
  });
  return;
}