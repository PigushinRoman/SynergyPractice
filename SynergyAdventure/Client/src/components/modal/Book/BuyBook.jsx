import "./CreatePost.css";


export function BuyBookModal({modalState,bookId,bookListRefetch,setBuyed})
{   
    const [isOpen, setOpen] = modalState;

    return(
            isOpen ?
            <div className="modal-background">
                <div className="modal">
                    <div className="flex-between">
                        <h2>Подтвердите покупку:</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content" style={{display:"flex",flexDirection:"row",gap:"10px"}}>
                        <div className="button-wrapper" style={{width:"100%"}}>
                            <button onClick={()=>{buyBook(bookId,setOpen,bookListRefetch,setBuyed)}}>Да</button>
                        </div>
                        <div className="button-wrapper" style={{width:"100%"}}>
                            <button onClick={()=>setOpen(false)}>Нет</button>
                        </div>
                    </div>
                </div>
            </div> :
            <></>
    )
}

async function buyBook(bookId,setOpen,bookListRefetch,setBuyed)
{
    const response = await fetch("http://127.0.0.1:3333/book/buy",{
        method:"POST",
        credentials:"include",
        headers: {
          "Content-Type": "application/json",
        },
        body:JSON.stringify({bookId:bookId})
    });
    if(response.status !== 200)
    {
        setBuyed(true);
        await bookListRefetch();
        setOpen(false);
        return;
    }
    setBuyed(true);
    await bookListRefetch();
    setOpen(false);
}