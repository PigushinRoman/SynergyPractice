import {useState } from "react";
import "./CreateUserModal.css";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

export function LoginUserModal({modalState})
{   
    const [isOpen, setOpen] = modalState;
    const [emailValidation,setEmailValidation] = useState(false);
    const [passwordValidation,setPasswordValidation] = useState(false);
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const {setUser} = useContext(AuthContext);

    return(
            isOpen ?
            <div className="modal-background">
                <div className="modal">
                    <div className="flex-between">
                        <h2>Вход</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <div className="modal-right">
                            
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
                        <button onClick={()=>{userLogin(email,password,{
                        closeModal:setOpen,
                        passwordValidation:setPasswordValidation,
                        emailValidation:setEmailValidation,
                        setOpen:setOpen,
                        setUser:setUser,
                    })}}>Вход</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function userLogin(email,password,callbacks)
{
    const userData = {};

    if(email.length > 0 && password.length > 0 )
    {
        userData["email"] = email;
        userData["password"] = password;
        
        const response = await fetch("http://127.0.0.1:3333/user/login",{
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
                        }
                    }
                });
            }
        }
        if(response.status === 200){
            const data = await response.json();
            callbacks.setUser(data);
            callbacks.setOpen(false);
        }
    }
}