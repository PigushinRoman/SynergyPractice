
import "./JorneyCreation.css"

import BasePage from "./BasePage/BasePage.jsx"
import { AuthContext } from "../context/authContext.jsx";
import { useContext,useEffect,useState } from "react"
import { useNavigate } from "react-router";


export function JorneyCreation()
{
    const defaultValues = {
        description:null,
        title:null,
        cost: null,
        image: null,
        comfort: "1",
        safety: "1",
        population: "1",
        vegitation: "1"
    }

    const {user, setUser, isLoading} = useContext(AuthContext);

    const navigate = useNavigate();
    useEffect(() => {
        if (!isLoading && !user) {
          navigate("/404");
        }
    }, [isLoading, user, navigate]);


    const [placesData, setPlacesData] = useState([{...defaultValues,id:0}]);

    const handleAddPlace = () => {
        const index = placesData.length;
      setPlacesData([...placesData, {...defaultValues,id:index}]);
    };

    const handleUpdatePlace = (index, newData) => {
      const updatedPlaces = [...placesData];
      updatedPlaces[index] = newData;
      setPlacesData(updatedPlaces);
    };

    const [journeyTitle,setTitle] = useState("");
    const [journeyDescription,setDescription] = useState("");

    return (
    <>
      {isLoading ? (
        <>Загрузка</>
      ) : (
        <BasePage>
          <h1 style={{ marginBottom: "25px" }}>Создание записи о путешествии</h1>
          <div className="post-container">
            <div className={`controll`} style={{ marginBottom: "25px" }}>
              <h3>Заголовок карточки</h3>
              <input
                type="text"
                name="adventure-title"
                placeholder="Назовите ваше путешествие"
                onChange={e=>setTitle(e.target.value)}
                value={journeyTitle}
              />
            </div>
            <div className={`controll description`} style={{ marginBottom: "25px" }}>
              <h3>Описание карточки</h3>
              <textarea
                type="text"
                name="adventure-title"
                placeholder="Опишите кратко ваше путешествие"
                onChange={e=>setDescription(e.target.value)}
                value={journeyDescription}
              />
            </div>
            <h3>Посещённые места:</h3>
            {placesData.map((place, index) => (
              <Section
                key={index}
                id={index}
                data={place}
                onChange={(newData) => handleUpdatePlace(index, newData)}
              />
            ))}
          </div>
          <div className="add-section" onClick={handleAddPlace} style={{ cursor: "pointer"}}>+Добавить место</div>
          <div className="add-section" onClick={e=>{handleSaveData({userId:user.id,journeyName:journeyTitle,jorneyDescription:journeyDescription,journeyPlaces:placesData})}} style={{ cursor: "pointer"}}>Сохранить</div>
        </BasePage>
      )}
    </>
  );
}

async function handleSaveData({userId,journeyName,jorneyDescription,journeyPlaces}) {

    console.log(journeyPlaces)
    const data = new FormData();
    data.append("userId",userId);
    data.append("journeyName",journeyName || null);
    data.append("jorneyDescription",jorneyDescription || null);
    data.append("journeyPlaces",JSON.stringify(journeyPlaces));

    journeyPlaces.forEach((place) => {
        data.append(`image_${place.id}`, place.image);
    });
    const response = await fetch("http://127.0.0.1:3000/jorney/add",{
        method:"POST",
        credentials:"include",
        body:data
    });
    window.location.assign('/');

}

function Section({ id, data, onChange }) {

    const handleInputChange = (field, value) => {
        onChange({ ...data, [field]: value, id });
    };

  const [image,setImage] = useState(null);
  const [imagePreview,imageSetPreview] = useState(null);

  function handleFileChange(event)
    {
        const file = event.target.files[0];
        setImage(file);
        handleInputChange("image", file)
        if(file)
        {
            const previewUrl = URL.createObjectURL(file);
            imageSetPreview(previewUrl);
        }
    }

  

  return (
    <div className="post-section">
      <h3>Место: {id + 1}</h3>
      
      <div className={`controll`}>
        <input
          type="text"
          placeholder="Название посещённого места"
          value={data.title || ""}
          onChange={(e) => handleInputChange("title", e.target.value)}
        />
      </div>
      
      <h3>Изображение места</h3>
      {imagePreview ? <div className="image-placeholder"><img src={imagePreview}/></div> : <div className="image-placeholder">Добавьте картинку</div>}
      <input type="file" id="file" onChange={e=>{handleFileChange(e)}}/>
      
      <div className={`controll description`}>
        <textarea
          placeholder="Информация о посещённом месте"
          value={data.description || ""}
          onChange={(e) => handleInputChange("description", e.target.value)}
        />
      </div>
      
      <div className={`controll`}>
        <input
          type="text"
          placeholder="Затраты (рублей)"
          value={data.cost || ""}
          onChange={(e) => handleInputChange("cost", e.target.value)}
        />
      </div>
      
      <h3 className="rating-header">Рейтинг:</h3>
      <div className="ratings">

        <div className={`controll`}>
          <p>Удобство передвижения</p>
          <select
            value={data.comfort || "1"}
            onChange={(e) => handleInputChange("comfort", e.target.value)}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>

        <div className={`controll`}>
          <p>Безопасность</p>
          <select
            value={data.safety || "1"}
            onChange={(e) => handleInputChange("safety", e.target.value)}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>

        <div className={`controll`}>
          <p>Населённость</p>
          <select
            value={data.population || "1"}
            onChange={(e) => handleInputChange("population", e.target.value)}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>

        <div className={`controll`}>
          <p>Растительность</p>
          <select
            value={data.vegitation || "1"}
            onChange={(e) => handleInputChange("vegitation", e.target.value)}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </div>
      </div>
    </div>
  );
};