import "./ProfilePage.css";
import BasePage from "./BasePage/BasePage";
import { Navigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useGetPublicPostsQuery,useGetHiddenRequestsQuery } from "../redux/post.js";
import { PostList } from "../components/widgets/PostList/PostList.jsx";

export default function ProfilePage()
{
    const posts = useGetPublicPostsQuery({author:true});
    const requests = useGetHiddenRequestsQuery();

    const {user,isLoading} = useContext(AuthContext);
    

    if(!isLoading && !user)
    {
        return <Navigate to="/"/>
    }
    return(
        <BasePage refetch={posts.refetch}>
            {user
            ?
            <>
            <div className="requests">
                {!requests.isLoading && requests.data.length > 0 && 
                <div className="requests-container">
                    <h3>Есть не обработанные запросы к постам:</h3>
                    {requests.data.map((request,index)=>{
                        return(
                            <div key={`request-${index}`}>
                            <p>ID поста: {request.postId}</p>
                            <p>ID запрашивающего: {request.postId}</p>
                            <div className="controlls-container">
                                <button onClick={()=>{acceptAccess(request.postId,requests)}}>Подтвердить</button>
                                <button onClick={()=>{declineAccess(request.id,requests)}}>Отказать</button>
                            </div>
                            </div>
                        )
                    })}
                </div>}
            </div>
            <div className="profile-content">
                <div className="profile-left">
                    <h2 className="page-header">Профиль</h2>
                    <div className="image-show">
                        <img src={user["avatar_url"]} alt="" className="preview-image"/>
                    </div>
                    <div className="profile-field">Имя:
                        <span className="profile-field-text"> {user["fullname"]}</span>
                    </div>
                    <div className="profile-field">Почта:
                        <span className="profile-field-text"> {user["email"]}</span>
                    </div>
                    <div className="profile-field">Подписчиков:
                        <span className="profile-field-text"> {user["number_of_subcribers"]}</span>
                    </div>
                    <div className="profile-field">О себе:
                        <span className="profile-field-text"> {user["about"]}</span>
                    </div>
                </div>
                <div className="profile-right">
                    <h2 className="page-header">Мои посты</h2>
                    <div className="profile-content">
                        <>
                            {
                                posts.error ?  <Navigate to="/"/> :
                                posts.isLoading
                                ? <PostList isLoad={true}/>
                                : <PostList posts={posts.data.data} controlls={true} refetch={posts.refetch} noFilter={true}/>
                            }
                        </>
                    </div>
                </div>
            </div>
            </>

            :<>Загрузка</>}
        </BasePage>
    )
}


async function acceptAccess(postId,requests)
{

    const postData = {
        postId:postId
    };

    await fetch("http://127.0.0.1:3333/postRequests",{
        method:"PUT",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        },
        body:JSON.stringify(postData)
    });
    requests.refetch();
    return;
}

async function declineAccess(requestId,requests)
{
    const postData = {
        requestId:requestId
    };

    await fetch("http://127.0.0.1:3333/postRequests",{
        method:"DELETE",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        },
        body:JSON.stringify(postData)
    });
    requests.refetch();
    return;
}