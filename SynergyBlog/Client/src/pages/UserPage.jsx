import "./ProfilePage.css";
import BasePage from "./BasePage/BasePage";
import { Navigate,useParams } from "react-router";
import { useGetPublicPostsQuery } from "../redux/post.js";
import { PostList } from "../components/widgets/PostList/PostList.jsx";
import { useGetUserProfileQuery } from "../redux/post.js";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

export default function UserPage()
{
    const {id} = useParams();
    const posts = useGetPublicPostsQuery({author:true,authorId:id});
    const { data,refetch } = useGetUserProfileQuery(id);
    const user = useContext(AuthContext);

    return(
        <BasePage refetch={posts.refetch}>
            {data
            ?
            <>
            <div className="profile-content">
                <div className="profile-left">
                    <h2 className="page-header">Профиль</h2>
                    <div className="image-show">
                        <img src={data["avatar_url"]} alt="" className="preview-image"/>
                    </div>
                    <div className="profile-field">Имя:
                        <span className="profile-field-text"> {data["fullname"]}</span>
                    </div>
                    <div className="profile-field">Почта:
                        <span className="profile-field-text"> {data["email"]}</span>
                    </div>
                    <div className="profile-field">Подписчиков:
                        <span className="profile-field-text"> {data["number_of_subcribers"]}</span>
                    </div>
                    <div className="profile-field">О себе:
                        <span className="profile-field-text"> {data["about"]}</span>
                    </div>
                    {
                        user.user && user.user.id != id
                        ?<div className="profile-field">{data["subscription"] ? <button onClick={()=>{unSubscribeFromUser(id,refetch)}}>Отписаться</button> : <button onClick={()=>{subscribeToUser(id,refetch)}}>Подписаться</button>}</div>
                        :<></>
                    }
                </div>
                <div className="profile-right">
                    <h2 className="page-header">Посты</h2>
                    <div className="profile-content">
                        <>
                            {
                                posts.error ?  <Navigate to="/"/> :
                                posts.isLoading
                                ? <PostList isLoad={true}/>
                                : <PostList posts={posts.data.data} refetch={posts.refetch} noFilter={true}/>
                            }
                        </>
                    </div>
                </div>
            </div>
            </>
            :<>Загрузка</>
            }
        </BasePage>
    )
}

async function subscribeToUser(id,refetchUser)
{
    if(!id || !refetchUser)
    {
        return;
    }

    const subscribeData = {subscribeToUserId:id}

    await fetch("http://127.0.0.1:3333/subscribe",{
        credentials:"include",
        method:"POST",
        headers: {
            "Content-Type": "application/json",
        },
        body:JSON.stringify(subscribeData)
    })
    refetchUser();
}

async function unSubscribeFromUser(id,refetchUser)
{
    if(!id || !refetchUser)
    {
        return;
    }

    const subscribeData = {subscribeToUserId:id}

    await fetch("http://127.0.0.1:3333/unsubscribe",{
        credentials:"include",
        method:"POST",
        headers: {
            "Content-Type": "application/json",
        },
        body:JSON.stringify(subscribeData)
    })
    refetchUser();
}