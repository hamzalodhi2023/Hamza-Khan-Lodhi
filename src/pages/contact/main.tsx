import ContactPage from './ContactPage';
import '../../index.css';
import { mountApp } from '../../router/Router';

mountApp({ path: '/contact', Component: ContactPage });
