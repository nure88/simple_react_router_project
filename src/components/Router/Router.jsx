
import { createBrowserRouter } from 'react-router'
import Root from './Root'
import HeroIo from '../pages/HeroIo'
import AllProducts from '../pages/AllProducts'
import ProductDetails from '../pages/ProductDetails'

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
        },
        {
            path: '/details/:id',
            element: <ProductDetails />
        }
 
       
    ]

    }
])

export default Router
