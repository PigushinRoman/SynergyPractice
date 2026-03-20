import "./Header.css"
import { Logo } from "./headerComponents/logo"
import { Link } from "react-router";
import {useState } from "react";
import { CreateUserModal } from "../../modal/User/CreateUserModal.jsx";
import {LoginUserModal} from "../../modal/User/LoginUserModal.jsx";
import { CreatePost } from "../../modal/Post/CreatePost.jsx";

export function Header({authProp,refetch})
{

    const [isRegisterOpen,setRegisterModal] = useState(false);
    const [isLoginOpen,setLoginModal] = useState(false);

    return(
        <div className="header">
            <Logo/>
            {
                authProp.user 
                ? <AuthHeader authProp={authProp} refetch={refetch}/>
                : <div className="login-text">
                    <CreateUserModal modalState={[isRegisterOpen,setRegisterModal]}/>
                    <LoginUserModal modalState={[isLoginOpen,setLoginModal]}/>
                    <p><span className="modal-link" onClick={()=>{setLoginModal(prev=>!prev)}}>Войдите</span> или <span className="modal-link" onClick={()=>{setRegisterModal(prev=>!prev)}}>зарегестрируйтесь</span> для больших возможностей</p>
                </div>
            }
        </div>
    )
}

function AuthHeader({authProp,refetch})
{
    const [isOpen,setOpen] = useState(false);
    const [isModalOpen,setModalOpen] = useState(false);

    return(
        <div className="profile">
            <div className="header-menu-link">
                <Link to="/">Все посты</Link>
                <Link to="/profile">Профиль</Link>
            </div>
            <div className="profile-menu">
                <a className="header-menu-link-item special" onClick={(e)=>{e.preventDefault();setModalOpen(true)}}>+ ДОБАВИТЬ ПОСТ</a>
                <div className="avatar-container">
                    {
                        authProp.user.avatar_url
                        ? <img src={authProp.user.avatar_url}/>
                        : <div className="image-placeholder"></div>
                    }
                </div>
            </div>
            <div onClick={()=>setOpen(prev=>!prev)} className="drop-down-controll-container">
                {authProp.user.fullname}
                {
                    isOpen
                    ?<div className="drop-down">
                        <ul>
                            <li><Link to="/">Все посты</Link></li>
                            <li><Link to="/profile">Профиль</Link></li>
                            <li><a onClick={(e)=>{e.preventDefault;logout(authProp.setUser)}}>Выход</a></li>
                        </ul>
                    </div>
                    :<></>
                }
            </div>
            <CreatePost refetchPosts={refetch} modalState={[isModalOpen,setModalOpen]} refetch={refetch}/>
        </div>
    )
}

async function logout(callback)
{
    await fetch("http://127.0.0.1:3333/user/logout",{
        method:"POST",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        }
    })
    callback(null);
}