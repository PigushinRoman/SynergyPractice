import { BuyBookModal } from "../../modal/Book/BuyBook"
import { EditBookModal } from "../../modal/Book/EditBook"
import {ShowBook} from "../../modal/Book/ShowBook"


import { useState } from "react";
import "./Book.css"

export function Book({data,isLoad,user,isBookBuyed,bookListRefetch,readmode})
{
  const [isBuyModalOpen,setBuyModal] = useState(false);
  const [isBuyed, setBuyed] = useState(isBookBuyed);
  const [isShownModalOpen,setShowModal] = useState(false);


    if(isLoad)
    {
      return(<div className="book-container" style={{"minHeight":"286px"}}>
        <div className="left" style={{"backgroundColor":"rgba(128, 128, 128, 0.115)"}}></div>
        <div className="right" style={{"backgroundColor":"rgba(128, 128, 128, 0.115)"}}></div>
      </div>)
    }
    
    return (
      <div className="book-container" key={data.id} >
        {data.bookPosterUrl ? <img src={data.bookPosterUrl}/> : <div className="poster-placeholder"></div>}
          <p><strong>Название:</strong> {data.bookName}</p>
          <p><strong>Автор:</strong> {data.author}</p>
          <p><strong>Жанр:</strong> {data.genre}</p>
          <p><strong>Дата выхода:</strong> {data.yearOfProduction}</p>
          {!readmode && <p><strong>Цена:</strong> {data.price} рублей</p>}
          {user && user.userType === "client" ? !isBuyed ?  
            <>
              <button style={{marginTop:"5px",marginBottom:"5px"}} className="" onClick={()=>{setBuyModal(true)}}>Купить</button>
              <BuyBookModal modalState={[isBuyModalOpen,setBuyModal]} bookId={data.id} bookListRefetch={bookListRefetch} setBuyed={setBuyed}/>
            </> 
            : <>
              {readmode ? <><button style={{marginTop:"5px",marginBottom:"5px"}} className="" onClick={()=>{setShowModal(true)}}>Читать</button><ShowBook modalState={[isShownModalOpen,setShowModal]} bookUrl={data.bookContentUrl}/></> : <button style={{marginTop:"5px",marginBottom:"5px",opacity:.50}} disabled className="">Куплена</button>}
            </> 
            :<></>
          }
          {user && user.userType === "admin" &&
            <>
              <p><strong>Материалы книги: </strong><span style={{color:"red"}} onClick={()=>{setShowModal(true)}}>Открыть</span></p>
              <p><strong>Покупок:</strong> {data.buyTimes} раз</p>
              <button style={{marginTop:"5px",marginBottom:"5px"}} className="" onClick={()=>{setBuyModal(true)}}>Редактировать</button>
              <EditBookModal modalState={[isBuyModalOpen,setBuyModal]} data={data} bookListRefetch={bookListRefetch}/>
              <ShowBook modalState={[isShownModalOpen,setShowModal]} bookUrl={data.bookContentUrl}/>
            </>
          }

      </div>
    )
}