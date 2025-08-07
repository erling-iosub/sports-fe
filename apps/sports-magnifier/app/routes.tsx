import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('./app.tsx'),
  route('about', './routes/simple-page.tsx'),
  route('/admin', './routes/admin-page.tsx')
] satisfies RouteConfig;
