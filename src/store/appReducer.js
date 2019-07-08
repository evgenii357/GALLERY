import auth from './auth/reducers';
import { combineReducers } from 'redux';

const appReducer = combineReducers({ auth });

export default appReducer;
