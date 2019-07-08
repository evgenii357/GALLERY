export const LOG_IN = 'LOG_IN';
export const LOG_OUT = 'LOG_OUT';
export const ADD_USER = 'ADD_USER';

export const logIn = currentUser => {
  return {
    type: LOG_IN,
    currentUser
  };
};

export const logOut = () => {
  return {
    type: LOG_OUT
  };
};

export const addUser = currentUser => {
  return {
    type: ADD_USER,
    currentUser
  };
};
