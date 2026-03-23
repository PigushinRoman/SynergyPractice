

import "./ShowPost.css"

export function ShowPost({data})
{
    const places = JSON.parse(data);

    return(
    <div className="place-list">
        {
            places.length <= 0 
            ? <>места не указаны</> 
            : places.map((place,index)=><Place key={index} placeData={place}/>)
        }
    </div>
    )
    
}

function Place({placeData})
{
    console.log(placeData)
    const name = placeData.placeName;
    const description = placeData.placeDescription;
    const grades = placeData.placeGrades;
    const imageUrl = placeData.placeImage;
    const cost = placeData.placeCost;

    return(
    <div className="place">
        <div className="place-body">
            <h3>{name}</h3>
            <div className="image-placeholder">{imageUrl ? <img src={imageUrl}/> : <p>Картинка не указана</p>}</div>
            <p>{description}</p>
        </div>
        <div className="place-info">
            {cost ? <p><strong>Затраты:</strong> {cost} рублей.</p> : <p><strong>Затраты:</strong> не указаны</p>}
            <ul>
                <h3>Итоговая оценка</h3>
                <li><strong>Удобство передвижения</strong>: {grades.comfort} / 5</li>
                <li><strong>Безопасность</strong>: {grades.safety}  / 5</li>
                <li><strong>Населённость</strong>: {grades.population}  / 5</li>
                <li><strong>Растительность</strong>: {grades.vegitation}  / 5</li>
            </ul>
        </div>
    </div>
    )
}

