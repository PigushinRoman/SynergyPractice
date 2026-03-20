import {useState,useContext } from "react";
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
    const [about,setAbout] = useState("");
    const [image,setImage] = useState(null);
    const [imagePreview,imageSetPreview] = useState(null);
    const [password,setPassword] = useState("");
    const [passwordRepeat,setPasswordRepeat] = useState("");
    const {setUser} = useContext(AuthContext);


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
                        <h2>Создание пользователя</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <div className="modal-left">
                            <span>Аватар:</span>
                            <div className="image-show">
                                <img src={imagePreview ? imagePreview : "/"} alt="" className="preview-image"/>
                            </div>
                            <input type="file" id="file" onChange={e=>{handleFileChange(e)}}/>
                        </div>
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
                            <div className="controll">
                                <label htmlFor="passwordR">Повторите пароль:</label><br/>
                                <input className={passwordValidation ? "error" : ""} type="password" name="passwordR" id="passwordR" value={passwordRepeat} onChange={e=>setPasswordRepeat(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="about">О себе:</label><br/>
                                <input type="text" name="about" id="about" value={about} onChange={e=>setAbout(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                    <div className="button-wrapper">
                        <button onClick={()=>{userCreation(fullname,email,password,passwordRepeat,image,about,{
                        closeModal:setOpen,
                        nameValidation:setNameValidation,
                        passwordValidation:setPasswordValidation,
                        emailValidation:setEmailValidation,
                        setOpen:setOpen,
                        setUser:setUser
                    })}}>Создать</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function userCreation(fullname,email,password,passwordRepeat,image,about,callbacks)
{
    const userData = {};
    if(image)
    {
        const data = new FormData();
        data.append("image",image);
        const imageUploadResponse = await fetch("http://127.0.0.1:3333/public/upload",{
            method:"POST",
            body:data
        });

        const imageUrl = await imageUploadResponse.json();
        userData["avatar_url"] = `http://127.0.0.1:3333${imageUrl.url}`;
    }

    if(about)
    {
        userData["about"] = about;
    }

    if(fullname.length > 0 && email.length > 0 && (password.length > 0 && (password && passwordRepeat)))
    {
        userData["fullname"] = fullname;
        userData["email"] = email;
        userData["password"] = password;
        
        const response = await fetch("http://127.0.0.1:3333/user",{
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
            callbacks.setOpen(false);
            callbacks.setUser(data.data);
        }
    }
}