import { createStore } from 'redux';
import appReducer from './appReducer';

export const appStore = createStore(appReducer);
appStore.subscribe(() => console.log('state: ', appStore.getState()));
appStore.dispatch({ type: 'dasd' });
