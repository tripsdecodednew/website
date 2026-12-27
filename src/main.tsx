import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createRootRoute, createRoute, createRouter, Outlet, RouterProvider } from '@tanstack/react-router';
import './styles.css';
import { Index } from './routes/home';
import { ArticlePage, ArticleNotFound } from './routes/article';

const rootRoute = createRootRoute({ component: Outlet, notFoundComponent: ArticleNotFound });
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Index });
const articleRoute = createRoute({ getParentRoute: () => rootRoute, path: '/articles/$slug', component: ArticlePage });

const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, articleRoute]),
  basepath: import.meta.env.BASE_URL,
  scrollRestoration: true,
});

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

createRoot(document.getElementById('root')!).render(<StrictMode><RouterProvider router={router} /></StrictMode>);
