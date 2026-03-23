import "./Header.css"
import { Logo } from "./headerComponents/Logo"
import { LoginUserModal } from "../Modals/LoginUserModal"
import { CreateUserModal } from "../Modals/CreateUserModal"
import { useState } from "react"
import { Link } from "react-router"

export function Header({authProp})
{

    const [loginModal,setLoginModal] = useState(false);
    const [createModal,setCreateModal] = useState(false);

    return(
        <div className="header">
            <Logo/>
            {
                authProp.user
                ? <AuthHeader authProp={authProp}/>
                :<div className="login-text">
                    <div>
                        <LoginUserModal modalState={[loginModal,setLoginModal]}/>
                        <CreateUserModal modalState={[createModal,setCreateModal]}/>

                        <span onClick={()=>setLoginModal(true)} className="modal-link">Войдите
                        </span> или&nbsp;

                        <span onClick={()=>setCreateModal(true)} className="modal-link" >зарегестрируйтесь
                        </span> для больших возможностей
                    </div>
                </div>
            }
        </div>
    )
}

function AuthHeader({authProp})
{
    const [isOpen,setOpen] = useState(false);

    return(
        <div className="profile">
            <div className="header-menu-link">
            </div>
            <div className="profile-menu">
                <Link to={"/post/create"} className="header-menu-link-item special">+ ДОБАВИТЬ ЗАПИСЬ</Link>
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
                            <li><a onClick={(e)=>{e.preventDefault;logout(authProp.setUser)}}>Выход</a></li>
                        </ul>
                    </div>
                    :<></>
                }
            </div>
        </div>
    )
}

async function logout()
{
    await fetch("http://127.0.0.1:3000/user/logout",{
        method:"POST",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        }
    })
    window.location.assign('/');
}