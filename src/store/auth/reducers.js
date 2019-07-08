import { LOG_IN, LOG_OUT } from './actions';

const initialState = {
  isAuthed: false,
  login: ''
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOG_IN:
      return {
        ...state,
        isAuthed: true,
        login: action.login
      };

    case LOG_OUT:
      return {
        ...state,
        isAuthed: false,
        login: ''
      };

    default:
      return state;
  }
};

export default authReducer;
