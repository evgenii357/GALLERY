import React from 'react';
import ReactDOM from 'react-dom';
import WrappedApp from './App';

// import { createStore } from 'redux';
import { Provider } from 'react-redux';
import { appStore } from './store/store';

ReactDOM.render(
  <Provider store={appStore}>
    <WrappedApp />
  </Provider>,
  document.getElementById('root')
);
