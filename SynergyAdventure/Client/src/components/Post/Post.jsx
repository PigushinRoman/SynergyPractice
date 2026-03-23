import "./Post.css"

export function Post({data})
{
    console.log(data);

    return(
        <div className="jorney-wrapper">
            <div className="left">
                <h3>{data.title}</h3>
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
    )
}