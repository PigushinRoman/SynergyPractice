import "./BasePage.css"
import { Header } from "../../components/widgets/Header/Header.jsx"
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext.jsx";

export function BasePage({children,refetch})
{
    const {user, setUser, isLoading} = useContext(AuthContext);
    if(isLoading)
    {
        return(<>загрузка</>)
    }
    else{
        return(
        <div className="main-wrapper">
            <Header refetch={refetch} authProp={{user,setUser}}/>
            <div className="content-wrapper">{children}</div>
        </div>
    )
    }
}

export default BasePage