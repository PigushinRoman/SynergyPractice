import BasePage from "./BasePage/BasePage"
import { Post } from "../components/Post/Post";
import { AuthContext } from "../context/authContext";
import { useContext,useEffect,useState } from "react";
import { Link } from "react-router";


export function Home()
{
    const {user, setUser, isLoading} = useContext(AuthContext);

    const [data, setData] = useState(null);
    const [isContentLoaded, setContentLoad] = useState(false);

    useEffect(function(){

        if(!isContentLoaded)
        {
            async function fetchD() {
            
            const response = await fetch("http://127.0.0.1:3000/jorney/all");
            if(response.status !== 200)
            {
                setContentLoad(true);
                setData([]);
                return;
            }
            const data = await response.json();
            setContentLoad(true);
            setData(data.data);
            }
            fetchD();
        }

    },[])


    return(
        <>
            {isLoading || !isContentLoaded
                ? <>Загрузка</>
                : 
                <BasePage>
                    <h1>Главная</h1>
                    <div className="post-list-container">
                        {data.length > 0 ? data.map((post,index)=><Link key={index} to={`/post/${post.id}`}><div className="jorney-item"><Post data={post}/></div></Link>) : <p>Нет постов</p>}
                    </div>
                </BasePage>
            }
        </>
    )
}