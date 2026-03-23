import { BrowserRouter,Routes,Route } from "react-router"
import { AuthProvider } from "./context/authContext.jsx"

import {NotFound} from "./pages/NotFound.jsx"
import { Home } from "./pages/Home.jsx"
import {JorneyCreation} from "./pages/JorneyCreation.jsx"
import {JorneyPage} from "./pages/JorneyPage.jsx"

function Config() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/post/create" element={<JorneyCreation/>}/>
            <Route path="/post/:id" element={<JorneyPage/>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    
  ) 
}

export default Config
