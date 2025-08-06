/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { Provider } from 'react-redux';
import { name as appName } from './app.json';
import store from './components/redux/store'; // Adjust the import path as necessary

// Define a function component that returns your wrapped App:
const ReduxApp = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

// Register THAT function, not the JSX:
AppRegistry.registerComponent(appName, () => ReduxApp);

