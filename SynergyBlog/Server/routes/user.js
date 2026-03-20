import {createUser,loginUser,updateUser,getUserInformation,getProfile,updatePassword,logout} from "../controllers/user.js";
import { createValidation,loginValidation, changePassword} from "../controllers/helpers/userValidationRules.js";

export function userRoutes(router)
{
    //Создание пользователя
    router.post("/user",
        createValidation,
        createUser
    );

    //Логин
    router.post("/user/login",
        loginValidation,
        loginUser
    );

    //Обновление пользователя
    router.put("/user",
        updateUser
    );


    //Получение данных о юзере
    router.get("/user/:id",
        getUserInformation
    )

    //Просмотр своего профиля
    router.get("/user",
        getProfile
    )

    //Выход своего профиля
    router.post("/user/logout",
        logout
    )

    //Замена пароля
    router.put("/user/updatePassword",
        changePassword,
        updatePassword
    )
}