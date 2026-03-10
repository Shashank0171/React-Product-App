import React from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'

import Home from './components/Home';
import Contacts from './components/ContactUs'
import Product from './components/Product';

import RootLayout from './components/RootLayout';
import ProductList from './components/ProductList';
function App() {
  const routingObj=createBrowserRouter([
    {
      path:"/",
      element:<RootLayout/>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:'contacts',
          element:<Contacts/>
        },
        {
          path:'products',
          element:<ProductList/>,
          
        },{ path: "product", element: <Product /> },
        
          ]
        }


      ])
      return <RouterProvider router={routingObj} />
    }
  

 

export default App