import { useGetPurchasesBooksQuery } from '../redux/book';
import BasePage from './BasePage/BasePage';
import {BookList} from "../components/widgets/BookList/BookList";

function PurchasesPage() {

const { data, isLoading, error, refetch } = useGetPurchasesBooksQuery();


    return (
      <BasePage refetch={refetch}>
      {
        error 
        ? <>500: возникла ошибка</>:

        isLoading
        ? <BookList isLoad={true}/>
        : <BookList readmode={true} books={data} refetch={refetch}/>
      }
      </BasePage>
    ) 
}

export default PurchasesPage
