import App from './App';
import './index.css';
import { mountApp } from './router/Router';

mountApp({ path: '/', Component: App });
