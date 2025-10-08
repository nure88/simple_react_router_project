import React from 'react'
import { createBrowserRouter } from 'react-router'
import Root from './Root'
import HeroIo from '../pages/HeroIo'
import AllProducts from '../pages/AllProducts'

const Router = createBrowserRouter([
    {path:'/',
    element: <Root />,
    children: [
        {
            path:'/',
            element: <HeroIo />
        },
        {
            path: '/apps',
            element: <AllProducts />
        }
    ]

    }
])

export default Router
