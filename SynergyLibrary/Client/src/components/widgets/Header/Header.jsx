import "./Header.css"
import { Logo } from "./headerComponents/logo"
import { Link, useNavigate } from "react-router";
import {useState } from "react";
import { CreateUserModal } from "../../modal/User/CreateUserModal.jsx";
import {LoginUserModal} from "../../modal/User/LoginUserModal.jsx";
import { AddBookModal } from "../../modal/Book/AddBook.jsx";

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

function AuthHeader({authProp})
{
    const [isOpen,setOpen] = useState(false);
    const [isAddOpen,setAddOpen] = useState(false);
    const navigate = useNavigate();

    return(
        <div className="profile">
            <div className="header-menu-link">
                <Link to="/">Каталог книг</Link>
                {authProp.user.userType === "client" && <Link to="/purchaces">Мои книги</Link>}
            </div>
            <div className="profile-menu">
                {authProp.user.userType === "admin" && <><AddBookModal modalState={[isAddOpen,setAddOpen]}/><span onClick={()=>{setAddOpen(true)}}>+ Добавить книгу</span></>}
            </div>
            <div onClick={()=>setOpen(prev=>!prev)} className="drop-down-controll-container">
                {<p className="link-button">{authProp.user.fullname}</p>}
                {
                    isOpen
                    ?<div className="drop-down">
                        <ul>
                            <Link className="drop-down-link" to="/">Каталог книг</Link>
                            {authProp.user.userType === "client" && <Link className="drop-down-link" to="/purchaces">Мои книги</Link>}
                            <li><a onClick={(e)=>{e.preventDefault;logout(authProp.setUser,navigate)}}>Выход</a></li>
                        </ul>
                    </div>
                    :<></>
                }
            </div>
        </div>
    )
}

async function logout(callback)
{
    await fetch("http://127.0.0.1:3333/logout",{
        method:"POST",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        }
    })
    callback(null);
    window.location.assign('/');
}