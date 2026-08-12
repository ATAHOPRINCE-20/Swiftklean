/**
 * SSR entry point — used only during pre-rendering at build time.
 * This file is NOT part of the client bundle.
 */
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { routeDefinitions } from "./app/routes.tsx";
import "./styles/index.css";

export async function render(url: string): Promise<{
  html: string;
  helmetContext: Record<string, unknown>;
}> {
  const helmetContext: Record<string, unknown> = {};

  // Step 1: Create a static handler from the route definitions
  const handler = createStaticHandler(routeDefinitions);

  // Step 2: Create a fetch Request for the given URL
  const request = new Request(`https://swiftklean.com${url}`);

  // Step 3: Run the handler to get the routing context
  const context = await handler.query(request);

  // If the response is a redirect, return empty (the pre-render will skip it)
  if (context instanceof Response) {
    throw new Error(`Redirect encountered for ${url}`);
  }

  // Step 4: Create the static router with the resolved context
  const router = createStaticRouter(handler.dataRoutes, context);

  // Step 5: Render to HTML string
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouterProvider router={router} context={context} />
    </HelmetProvider>
  );

  return { html, helmetContext };
}
