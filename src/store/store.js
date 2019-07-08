import { applyMiddleware, createStore } from 'redux';
import appReducer from './appReducer';

export const appStore = createStore(appReducer);
appStore.subscribe(() => console.log(appStore.getState()));
