import {useState,useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../../context/AuthContext";
import "./CreateUserModal.css";

export function CreateUserModal({modalState})
{   
    const [isOpen, setOpen] = modalState;

    const [nameValidation,setNameValidation] = useState(false);
    const [emailValidation,setEmailValidation] = useState(false);
    const [passwordValidation,setPasswordValidation] = useState(false);

    const [fullname,setFullname] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const {setUser} = useContext(AuthContext);
    const redirect = useNavigate();


    return(
            isOpen ?
            <div className="modal-background">
                <div className="modal">
                    <div className="flex-between">
                        <h2>Создание пользователя</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <div className="modal-right">
                            <div className="controll">
                                <label htmlFor="fname">Имя:</label><br/>
                                <input className={nameValidation ? "error" : ""} type="text" name="fullname" id="fname" value={fullname} onChange={e=>setFullname(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="email">Email:</label><br/>
                                <input className={emailValidation ? "error" : ""} type="text" name="email" id="email" value={email} onChange={e=>setEmail(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="fname">Пароль:</label><br/>
                                <input className={passwordValidation ? "error" : ""} type="password" name="password" id="password" value={password} onChange={e=>setPassword(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                    <div className="button-wrapper">
                        <button onClick={()=>{userCreation(fullname,email,password,{
                        closeModal:setOpen,
                        nameValidation:setNameValidation,
                        passwordValidation:setPasswordValidation,
                        emailValidation:setEmailValidation,
                        setOpen:setOpen,
                        setUser:setUser,
                        redirect:redirect
                    })}}>Создать</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function userCreation(fullname,email,password,callbacks)
{
    const userData = {};

    if(fullname.length > 0 && email.length > 0 && password.length > 0)
    {
        userData["fullname"] = fullname;
        userData["email"] = email;
        userData["password"] = password;
        
        const response = await fetch("http://127.0.0.1:3333/user/register",{
            method:"POST",
            credentials:"include",
            headers: {
              "Content-Type": "application/json",
            },
            body:JSON.stringify(userData)
        });


        if(!response.status === 200)
        {
            const data = await response.json();
            if(data.response === "Validation error")
            {
                const errors = data.errors;
                const eSet = new Set();
                errors.forEach(element => {
                    if(!eSet.has(element.field))
                    {
                        eSet.add(element.field);
                        switch(element.field)
                        {
                            case "email":
                                callbacks.emailValidation(true);
                                break;
                            case "password":
                                callbacks.passwordValidation(true);
                                break;
                            case "fullname":
                                callbacks.nameValidation(true);
                                break;
                        }
                    }
                });
            }
        }
        if(response.status === 200){
            const data = await response.json();
            console.log(data);
            callbacks.setUser(data);
            callbacks.setOpen(false);
            console.log('Before navigater')
            window.location.assign('/');
        }
    }
}