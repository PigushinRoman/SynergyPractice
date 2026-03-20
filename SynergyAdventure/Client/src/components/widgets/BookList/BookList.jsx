import "./BookList.css"
import { Book } from "../Book/Book.jsx"
import { AuthContext } from "../../../context/AuthContext";
import { useContext,useMemo,useState } from "react";
import { useGetPurchasesQuery } from "../../../redux/book.js";

export function BookList({books,isLoad,refetch,readmode})
{
    const {user} = useContext(AuthContext);
    const buyData = useGetPurchasesQuery();
    const [sortBy, setSortBy] = useState("none");

    function parseDate(dateStr) {

      const [day, month, year] = dateStr.split("-");
      return new Date(+year, +month - 1, +day);
    }

    const sortedBooks = useMemo(() => {
    if (sortBy === "none") return books;

    const booksCopy = [...books];

    booksCopy.sort((a, b) => {
      if (sortBy === "author") {
        return a.author.localeCompare(b.author);
      }
      if (sortBy === "genre") {
        return a.genre.localeCompare(b.genre);
      }
      if (sortBy === "releaseDate") {
        const dateA = parseDate(a.yearOfProduction);
        const dateB = parseDate(b.yearOfProduction);
        return dateA - dateB;
      }
      return 0;
    });

    return booksCopy;
  }, [books, sortBy]);
    

    if(isLoad || buyData.isLoading)
    {
        const amountOfSkeleton = 1;
        const skeletons = [];

        for(let i = 0; i < amountOfSkeleton; i++)
        {
            skeletons.push(<Book key={`book-loader-${i}`} isLoad={true}/>)
        }
        return(<div className="book-list">{skeletons}</div>)
    }

    if(books.length <= 0)
    {
        return(<div className="book-list">Нет постов</div>)
    }

    return (
        <div className="list-container">
            <div style={{ marginBottom: "1rem" }}>
                <label>
                  Сортировка:&nbsp;
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="none">Без сортировки</option>
                    <option value="author">По автору</option>
                    <option value="genre">По категории (жанру)</option>
                    <option value="releaseDate">По дате выхода</option>
                  </select>
                </label>
            </div>
            <div className="book-list">
                {sortedBooks.map((data) => (
                  <Book
                    readmode={readmode}
                    user={user}
                    key={`book-${data.id}`}
                    data={data}
                    isBookBuyed={
                      (buyData.data && buyData.data.includes(data.id)) || false
                    }
                    bookListRefetch={refetch}
                  />
                ))}
            </div>
        </div>
    );
}