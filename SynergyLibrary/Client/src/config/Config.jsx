import { BrowserRouter,Routes,Route } from "react-router"
import { AuthProvider } from "../context/AuthContext.jsx"

import HomePage from "../pages/HomePage.jsx"
import NotFound from "../pages/NotFound.jsx"
import PurchasesPage from "../pages/PurchasesPage.jsx"

function Config() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/purchaces" element={<PurchasesPage/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    
  ) 
}

export default Config
