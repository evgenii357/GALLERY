import { LOG_IN, LOG_OUT } from './actions';

const initialState = (() => {
  const users = JSON.parse(localStorage.getItem('users'));
  const isAuthed = localStorage.getItem('isAuthed') === 'true' || false;
  const currentUser = localStorage.getItem('currentUser');

  return {
    users,
    isAuthed,
    currentUser
  };
})();

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOG_IN:
      return {
        ...state,
        isAuthed: true,
        currentUser: action.login
      };

    case LOG_OUT:
      return {
        isAuthed: false
      };

    default:
      return state;
  }
};

export default authReducer;
