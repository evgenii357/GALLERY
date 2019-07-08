import { LOG_IN, LOG_OUT, ADD_USER } from './actions';

const initialState = (() => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
  console.log('Current user from localStorage ', currentUser);

  return {
    users,
    currentUser
  };
})();

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOG_IN:
      console.log('log in');
      return {
        ...state,
        currentUser: action.currentUser
      };

    case LOG_OUT:
      console.log('log out');
      return {
        ...state,
        currentUser: null
      };

    case ADD_USER:
      const users = state.users;
      users.push({ ...action.currentUser, galleries: [] });
      console.log('add user');
      return {
        ...state,
        users
      };

    default:
      return state;
  }
};

export default authReducer;
