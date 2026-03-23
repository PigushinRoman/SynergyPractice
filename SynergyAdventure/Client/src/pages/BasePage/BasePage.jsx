import "./BasePage.css"
import { Header } from "../../components/Header/Header.jsx";
import { useContext } from "react";
import { AuthContext } from "../../context/authContext.jsx";

export function BasePage({children})
{
    const {user, setUser, isLoading} = useContext(AuthContext);
    if(isLoading)
    {
        return(<>загрузка</>)
    }
    else{
        return(
        <div className="main-wrapper">
            <Header authProp={{user,setUser}}/>
            <div className="content-wrapper">{children}</div>
        </div>
    )
    }
}

export default BasePage