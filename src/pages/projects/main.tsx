import ProjectsPage from './ProjectsPage';
import '../../index.css';
import { mountApp } from '../../router/Router';

mountApp({ path: '/projects', Component: ProjectsPage });
