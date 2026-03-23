import {useState } from "react";
import "./modal.css";

export function LoginUserModal({modalState})
{   
    const [isOpen, setOpen] = modalState;

    //Состояния для передачи в обработчик
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    //Состояния для отображения ошибок валидации
    const [emailError,setEmailError] = useState(false);
    const [passwordError,setPasswordError] = useState(false);

    //Состояние для отображения ошибки создания записи
    //Наверное было бы хорошо, если бы я эти состояния сгруппировал(их уже многовато) обьектами на сборщик данных и валидации, но пока не буду делать.
    const [userCreatedError,setCreationError] = useState(false);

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
                            <div className={`controll`}>
                                <label htmlFor="login">Логин*:</label><br/>
                                {emailError && <p className="text-error">{`${emailError}`}</p>}
                                <input className={(emailError ? " error" :"")} type="text" name="login" id="login" value={email} onChange={e=>setEmail(e.target.value)}/>
                            </div>
                            <div className="controll">
                                <label htmlFor="fname">Пароль*:</label><br/>
                                {passwordError && <p className="text-error">{`${passwordError}`}</p>}
                                <input className={(passwordError ? " error" :"")} type="password" name="password" id="password" value={password} onChange={e=>setPassword(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                    <div className="button-wrapper">
                        {userCreatedError && <p className="text-error">{`${userCreatedError}`}</p>}
                        <button onClick={()=>
                            formSubmit(
                                {email,password,},
                                {setEmailError,setPasswordError,setCreationError}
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

    const response = await fetch("http://127.0.0.1:3000/user/login",{
        method:"POST",
        credentials:"include",
        headers:{
             "Content-Type": "application/json"
        },
        body:JSON.stringify(data)
    });

    if(response.status !== 200)
    {
        const errorText = await response.json();
        validationErrors.setCreationError(errorText.response);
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

    return validate ? {email,password} : false;

}



