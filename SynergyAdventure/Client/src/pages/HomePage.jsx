import { useGetBooksQuery } from '../redux/book';
import BasePage from './BasePage/BasePage';
import {BookList} from "../components/widgets/BookList/BookList";

function HomePage() {

const { data, isLoading, error, refetch } = useGetBooksQuery();


    return (
      <BasePage refetch={refetch}>
      {
        error 
        ? <>500: возникла ошибка</>:

        isLoading
        ? <BookList isLoad={true}/>
        : <BookList books={data} refetch={refetch}/>
      }
      </BasePage>
    ) 
}

export default HomePage
