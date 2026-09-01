import './App.css'
import { createBrowserRouter,  RouterProvider} from 'react-router-dom';
import { Outlet } from 'react-router-dom'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import About from './components/About'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import Section1 from './components/Section1'
import Section2 from './components/Section2'
import Section3 from './components/Section3'

function App() {
  let router = createBrowserRouter([
    {
      path: '/',
      element: 
      <div>
        <Navbar />
        <Home />
      </div>
    },
    {
      path: '/dashboard',
      element:
      <div>
        <Navbar />
        <Dashboard />
        <Outlet />
      </div>,
      children: [
        {
          path: 'section1',
          element: <Section1 />
        },
        {
          path: 'section2',
          element: <Section2 />
        },
        {
          path: 'section3',
          element: <Section3 />
        }
      ]
    },
    {
      path: '/about',
      element:
      <div>
        <Navbar />
        <About />
      </div>
    },
    {
      path: '/profile/:id',
      element: 
      <div>
        <Navbar />
        <Profile />
      </div>
    }
  ])

  return (
    <>
      <RouterProvider router = {router} />
    </>
  )
}

export default App
