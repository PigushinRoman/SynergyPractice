import "./CreatePost.css";

export function ShowBook({modalState,bookUrl})
{   
    const [isOpen, setOpen] = modalState;

    return(
            isOpen ?
            <div className="modal-background">
                <div className="modal">
                    <div className="flex-between">
                        <h2>Просмотр</h2>
                        <span className="cross-controll" onClick={()=>setOpen(false)}>Закрыть</span>
                    </div>
                    <div className="modal-content">
                        <iframe className="viewver"
                            src={`https://docs.google.com/gview?url=${encodeURIComponent(bookUrl)}&embedded=true`} 
                            style={{ width: '100%', height: '600px' }}
                        />
                    </div>
                </div>
            </div> :
            <></>
    )
}