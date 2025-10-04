import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Laout from './Laout'
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import User from './components/User/User'
import Github, { Githubloader } from './components/Github/Github'  

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Laout />}>
      <Route index element={<Home />} /> 
      <Route path='About' element={<About />} />
      <Route path='Contact' element={<Contact />} />
      <Route path='User/:UserId' element={<User />} />
      <Route 
        path='Github' 
        element={<Github />} 
        loader={Githubloader}  
      />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
