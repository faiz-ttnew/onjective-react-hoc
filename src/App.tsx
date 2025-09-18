import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import routes from './routes';


const router = createBrowserRouter(routes, {
  future: {
    v7_normalizeFormMethod: true,
  },
});
function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
