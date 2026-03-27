import {createHashRouter,RouterProvider} from 'react-router-dom'
import FileComparePage from '../pages/FileComparePage'

export default function Routes() {
    const router = createHashRouter([
        {path:'/',element:<FileComparePage/> }
    ])
  return (
    <RouterProvider router={router} />
  )
}
