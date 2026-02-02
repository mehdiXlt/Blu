import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: "/",
    element: <SplitLanding />,
  },
  {
    path: "/individuals",
    element: <IndividualLayout />,  // shared layout for individuals
    children: [
      { index: true, element: <individuals.Home /> },
      { path: "quiz1", element: <individuals.Quiz1 /> },
      { path: "quiz2", element: <individuals.Quiz2 /> },
      { path: "partnership", element: <individuals.Partnership /> },
      { path: "blog", element: <individuals.BlogList /> },
      { path: "blog/:slug", element: <individuals.Post /> },
      { path: "contact", element: <individuals.Contact /> },
    ],
  },
  {
    path: "/corporate",
    element: <CorporateLayout />,  // different layout if needed
    children: [
      { index: true, element: <corporate.Home /> },
      { path: "contact", element: <corporate.Contact /> },
    ],
  },
  // optional 404
  { path: "*", element: <NotFound /> },
]);

// Then in main.jsx
<RouterProvider router={router} />