import "./PostList.css"
import { Post } from "../Post/post"
import { Link } from "react-router";
import { AuthContext } from "../../../context/AuthContext";
import { useContext } from "react";

export function PostList({posts,isLoad,tagLink,controlls,refetch,noFilter})
{
    const {user} = useContext(AuthContext);
    const tags = formTags(posts);
    if(isLoad)
    {
        const amountOfSkeleton = 1;
        const skeletons = [];

        for(let i = 0; i < amountOfSkeleton; i++)
        {
            skeletons.push(<Post key={`post-loader-${i}`} isLoad={true}/>)
        }
        return(<div className="post-list">{skeletons}</div>)
    }

    if(posts.length <= 0)
    {
        return(<div className="post-list">Нет постов</div>)
    }

    return (
        <div className="list-container">
            <div className="post-list">
                {posts.map(data=><Post key={`post-${data.id}`} data={data} controlls={controlls} refetch={refetch}/>)}
            </div>
            {
                !noFilter
                ?<div className="post-list-filters">
                {user && <div>
                    <div className="reset">
                        <div className="filter-tag-container"><Link className="link" to={!tagLink ? `/?isSubscribeOnly=true` : tagLink} key="tag-return">Отфильтровать по моим подпискам</Link></div>
                    </div>
                </div>}
                <h3 className="filter-header">Теги:</h3>
                <div className="tags-list">
                    {
                        tags && tags.length > 0
                        ?
                        <>
                            {tags.map((tag,index)=>
                                <div className="filter-tag-container" key={`post-${index}`}>
                                    <Link className="tag-link" to={!tagLink ? `/?tag=${tag}` : `${tagLink}/?tag=${tag}`}>#{tag}</Link>
                                </div>)
                            }
                        </>
                        :<>Нет тегов</>
                    }
                </div>
                <div className="reset"><div className="filter-tag-container"><Link className="link" to={!tagLink ? `/` : tagLink} key="tag-return">Сбросить фильтр</Link></div></div>
            </div>
                :<></>
            }
        </div>
    );
}

function formTags(posts)
{
    if(posts)
    {
        const mergeTags = posts.flatMap(
            post=>!post.isHidden && post.tags.replace(" ","").split(",")
        );
        return [...new Set(mergeTags)]
    }
}