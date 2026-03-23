import BasePage from "./BasePage/BasePage";
import { useState,useEffect,useContext } from "react";
import { useParams,useNavigate } from "react-router";
import { AuthContext } from "../context/authContext";
import { ShowPost } from "../components/Post/ShowPost";

import "./JorneyPage.css"

export function JorneyPage()
{
    const {user, setUser, isLoading} = useContext(AuthContext);
    const {id} = useParams();

    const [data, setData] = useState(null);
    const [isContentLoaded, setContentLoad] = useState(false);

    const navigate = useNavigate();


    useEffect(function(){

        if(!isContentLoaded)
        {
            async function fetchD() {
                const response = await fetch(`http://127.0.0.1:3000/jorney/${id}`);
                if(response.status !== 200)
                {
                    setContentLoad(true);
                    setData([]);
                    return;
                }
                const data = await response.json();
            
                setContentLoad(true);
                setData(data); 
            }

            fetchD();
        }

    },[])


    return(
        <>
        {isLoading || !isContentLoaded 
        ? <>ЗАГРУЗКА</> : 
        <BasePage>
            <h1 style={{ marginBottom: "25px" }}>Создание записи о путешествии</h1>
            <div className="post-container">
                <div className="jorney-header">
                    <div className="left">
                        <h2>{data.title}</h2>
                        <p>{data.description}</p>
                    </div>
                    <div className="right">
                        <div className="creator">
                            <div className="image-placeholder">{data.creator.avatar && <img src={data.creator.avatar}/>}</div>
                            <div className="author"><strong>Автор:</strong> {data.creator.name}</div>
                            <div className="created"><strong>Добавлен:</strong> {data.createdAt}</div>
                        </div>
                    </div>
                </div>
                <div className="jorney-body">
                    <ShowPost data={data.places}/>
                </div>
            </div>
        </BasePage>
        }
        </>
    )
}