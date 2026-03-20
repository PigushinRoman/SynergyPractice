import { useParams } from "react-router"
import BasePage from "./BasePage/BasePage";
import { useGetPostByIdQuery } from "../redux/post";
import "./PostPage.css";
import { getViewsCorrect } from "../utils/utils.js";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { Link } from "react-router";

export function PostPage()
{
    const {user} = useContext(AuthContext);
    const { id } = useParams();
    const { data, isLoading, error,refetch } = useGetPostByIdQuery(id);
    const [comment,setComment] = useState("");

    return(
        <BasePage>
              {
                error 
                ? <>500: возникла ошибка</>:
            
                isLoading
                ? <>Загружаюсь</>
                : <PostRender data={data.data.post} author={data.data.author}/>
              }

              {
                user
                ? <div className="comment-container">
                    <label htmlFor="comment">Оставьте комментарий:</label><br/>
                    <textarea onChange={(e)=>setComment(e.target.value)} className="comment-input" type="text" id="comment" name="comment" value={comment}/><br/>
                    <button onClick={()=>addComment(refetch,comment,setComment,id)} className="comment-submit">Отправить</button>
                </div>
                : <>Оставлять комментарии могут только авторизованные пользователи</>
              }
                <div className="comments-container">
                <h3 className="comments-header">Комментарии:</h3>
              {
                data && data.data.comments.length > 0
                ?  data.data.comments.map((comment,index)=>CommentRender(comment,index))
                : <>Нет комментариев</>
              }
              </div>

        </BasePage>
    )
}

function PostRender({data,author})
{
    return(
        <div className="post-show">
            <h1 className="post-title">{data.title}</h1>
             
            <p className="meta-data">{<Link to={`/profile/${data.author}`}>{author.fullname}</Link>}{` / ${data.formattedCreatedAt} / ${data.views} ${getViewsCorrect(data.views)}`}</p>
            <div className="post-image-wrapper">{data.posterUrl ? <img src={data.posterUrl}/> : <></>}</div>
            <p className="post-content">{data.content}</p>
        </div>
    )
}

function CommentRender(commentData,index)
{
    return(
    <div className="comment" key={index}>
        <div className="left">
            <div className="author-info">
                <div className="avatar-wrapper">
                    {
                        commentData.CommentCreator.avatar_url
                        ? <img src={commentData.CommentCreator.avatar_url} alt="" />
                        : <div className="image-placeholder"></div>
                    }
                </div>
                <div className="credentials">{commentData.CommentCreator.fullname}</div>
                <div className="comment-date">{commentData.formattedCreatedAt}</div>
            </div>
        </div>
        <div className="content">
            {commentData.content}
        </div>
    </div>
)
}

async function addComment(refetch,comment,setComment,id)
{
    if(!comment || comment.length < 0)
    {
        return;
    }

    const commentData = {
        postId:id,
        content:comment
    };

    const response = await fetch("http://127.0.0.1:3333/comments",{
        method:"POST",
        credentials:"include",
        headers: {
              "Content-Type": "application/json",
        },
        body:JSON.stringify(commentData)
    });
    if(response.status !== 200)
    {
        setComment("");
        return;
    }
    setComment("");
    refetch();
}

export default PostPage