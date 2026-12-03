import AboutPage from './AboutPage';
import '../../index.css';
import { mountApp } from '../../router/Router';

mountApp({ path: '/about', Component: AboutPage });
