import { BrowserRouter,Routes,Route } from "react-router"
import { AuthProvider } from "../context/AuthContext.jsx"

import HomePage from "../pages/HomePage.jsx"
import NotFound from "../pages/NotFound.jsx"
import PostPage from "../pages/PostPage.jsx"
import ProfilePage from "../pages/ProfilePage.jsx"
import UserPage from "../pages/UserPage.jsx"

function Config() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/profile" element={<ProfilePage/>}/>
          <Route path="/profile/:id" element={<UserPage/>}/>
          <Route path="/post/:id" element={<PostPage/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    
  ) 
}

export default Config
