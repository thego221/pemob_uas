import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent memanggil AppRegistry.registerComponent('main', () => App);
// Ini memastikan aplikasi berjalan baik di Expo Go maupun native build.
registerRootComponent(App);
