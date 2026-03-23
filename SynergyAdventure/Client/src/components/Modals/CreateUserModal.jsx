import {useState } from "react";
import "./modal.css";

export function CreateUserModal({modalState})
{   
    const [isOpen, setOpen] = modalState;

    //Состояния для передачи в обработчик
    const [email,setEmail] = useState("");
    const [fullname,setFullname] = useState("");
    const [password,setPassword] = useState("");
    const [passwordR,setPasswordR] = useState("");
    const [about,setAbout] = useState("");
    const [image,setImage] = useState(null);
    const [imagePreview,imageSetPreview] = useState(null);

    //Состояния для отображения ошибок валидации
    const [emailError,setEmailError] = useState(false);
    const [fullnameError,setFullnameError] = useState("");
    const [passwordError,setPasswordError] = useState(false);
    const [passwordRError,setPasswordRError] = useState(false);
    const [aboutError,setAboutError] = useState(false);

    //Состояние для отображения ошибки создания записи
    //Наверное было бы хорошо, если бы я эти состояния сгруппировал(их уже многовато) обьектами на сборщик данных и валидации, но пока не буду делать.
    const [userCreatedError,setCreationError] = useState(false);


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
                        <h2>Вход</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <div className="modal-left">
                            <label>Аватар:</label>
                            <div className="image-show">
                                <img src={imagePreview ? imagePreview : "/"} alt="" className="preview-image"/>
                            </div>
                            <input type="file" id="file" onChange={e=>{handleFileChange(e)}}/>
                        </div>
                        <div className="modal-right">
                            <div className={`controll`}>
                                <label htmlFor="login">Логин*:</label><br/>
                                {emailError && <p className="text-error">{`${emailError}`}</p>}
                                <input className={(emailError ? " error" :"")} type="text" name="login" id="login" value={email} onChange={e=>setEmail(e.target.value)}/>
                            </div>
                            <div className={`controll`}>
                                <label htmlFor="login">Имя*:</label><br/>
                                {fullnameError && <p className="text-error">{`${fullnameError}`}</p>}
                                <input className={(fullnameError ? " error" :"")} type="text" name="login" id="login" value={fullname} onChange={e=>setFullname(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="fname">Пароль*:</label><br/>
                                {passwordError && <p className="text-error">{`${passwordError}`}</p>}
                                <input className={(passwordError ? " error" :"")} type="password" name="password" id="password" value={password} onChange={e=>setPassword(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="fname">Повторите пароль*:</label><br/>
                                {passwordRError && <p className="text-error">{`${passwordRError}`}</p>}
                                <input className={(passwordRError ? " error" :"")} type="password" name="password" id="password" value={passwordR} onChange={e=>setPasswordR(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="about">О себе*:</label><br/>
                                {aboutError && <p className="text-error">{`${aboutError}`}</p>}
                                <input className={(aboutError ? " error" :"")} type="text" name="about" id="about" value={about} onChange={e=>setAbout(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                    <div className="button-wrapper">
                        {userCreatedError && <p className="text-error">{`${userCreatedError}`}</p>}
                        <button onClick={()=>
                            formSubmit(
                                {email,fullname,password,passwordR,about,image},
                                {setEmailError,setFullnameError,setPasswordError,setPasswordRError,setAboutError,setCreationError}
                            )}>Вход</button>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function formSubmit(userData,validationErrors) {
    const data = validateData(userData,validationErrors);
    if(!data) return;

    const formData = new FormData();
    for (const key in data) {
        formData.append(key, data[key]);
    }

    const response = await fetch("http://127.0.0.1:3000/user/register",{
        method:"POST",
        credentials:"include",
        body:formData
    });

    if(response.status !== 200)
    {
        validationErrors.setCreationError("Ошибка создания пользователя, попробуйте другой логин");
        return;
    }
    window.location.assign('/');

}

function validateData(userData,validationErrors)
{
    const email = userData.email;
    let validate = true;

    if(!email || email.length < 5)
    {
        validationErrors.setEmailError("Логин не указан или длинна меньше 5 символов");
        validate = false;
    }
    else
    {
        validationErrors.setEmailError(false);
    }

    const fullname = userData.fullname;
    if(!fullname)
    {
        validationErrors.setFullnameError("Имя не может быть пустым");
        validate = false;
    }
    else
    {
        validationErrors.setFullnameError(false);
    }

    const password = userData.password;
    if(!password || password.length < 5)
    {
        validationErrors.setPasswordError("Пароль не указан или длинна меньше 5 символов");
        validate = false;
    }
    else
    {
        validationErrors.setPasswordError(false);
    }

    const repeat = userData.passwordR;
    if((!password || password.length < 5) || password !== repeat)
    {
        validationErrors.setPasswordRError("Пароли не совпадают");
        validate = false;
    }
    else
    {
        validationErrors.setPasswordRError(false);
    }

    const about = userData.about;
    if(!about || about.length < 5)
    {
        validationErrors.setAboutError("Укажите пару слов о себе");
        validate = false;
    }
    else
    {
        validationErrors.setAboutError(false);
    }

    const image = userData.image;
    if(image && !image.type.startsWith('image/'))
    {
        console.log("asd")
        validate = false;
    }

    return validate ? {email,fullname,password,about,image} : false;

}

