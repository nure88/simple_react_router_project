import { createBrowserRouter } from 'react-router'
import Root from './Root'
import HeroIo from '../pages/HeroIo'
import AllProducts from '../pages/AllProducts'
import ProductDetails from '../pages/ProductDetails'
import ErrorPage from '../errorPage/ErrorPage'

const Router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        path: '/',
        element: <HeroIo />,
      },
      {
        path: '/apps',
        element: <AllProducts />,
      },
      {
        path: '/details/:id',
        element: <ProductDetails />,
      },
    ],
  },
])

export default Router
