import { useGetPublicPostsQuery } from '../redux/post';
import BasePage from './BasePage/BasePage';
import {PostList} from "../components/widgets/PostList/PostList";
import {useSearchParams } from 'react-router';

function HomePage() {

const [searchParams] = useSearchParams();
const tag = searchParams.get('tag');
const subs = searchParams.get('isSubscribeOnly');
const { data, isLoading, error, refetch } = useGetPublicPostsQuery({tags:tag,subs:subs});


    return (
      <BasePage refetch={refetch}>
      {
        error 
        ? <>500: возникла ошибка</>:

        isLoading
        ? <PostList isLoad={true}/>
        : <PostList posts={data.data} refetch={refetch}/>
      }
      </BasePage>
    ) 
}

export default HomePage
