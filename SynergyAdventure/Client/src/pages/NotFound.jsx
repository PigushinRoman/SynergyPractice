import BasePage from "./BasePage/BasePage"
import { useContext } from "react";
import { AuthContext } from "../context/authContext.jsx";

export function NotFound()
{

    const {user, setUser, isLoading} = useContext(AuthContext);

    return(
            <>
                {isLoading 
                    ? <>Загрузка</>
                    : 
                    <BasePage>
                        <h1>Не найдена: 404</h1>
                    </BasePage>
                }
            </>
    )
}

export default NotFound