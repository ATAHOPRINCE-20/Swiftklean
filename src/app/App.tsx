import { useMemo } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { routeDefinitions } from './routes';

export default function App() {
  // Create the browser router inside the component (not at module level)
  // so that importing App.tsx in a Node.js SSR context won't crash
  // with "document is not defined".
  const router = useMemo(() => createBrowserRouter(routeDefinitions), []);

  return (
    <HelmetProvider>
      <RouterProvider router={router} />
      <Analytics />
    </HelmetProvider>
  );
}