import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import DragRouter from './Router/DragRouter'
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={DragRouter}></RouterProvider>
  </StrictMode>
)
