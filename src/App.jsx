import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Layout from './components/Layout';
import Notes from './pages/Notes';
import SingleNote from './pages/SingleNote';
import EditNote from './pages/EditNote';
import ProtectedRoute from './components/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            path: "home",
            element: <Home />,
          },
          {
            path: "notes",
            element: <Notes />,
          },
          {
            path: "notes/:id",
            element: <SingleNote />,
          },
          {
            path: "edit/:id",
            element: <EditNote />,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;