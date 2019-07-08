import { TOGGLE_DIALOG_OPEN } from './actions';

const initialState = {
  isDialogOpen: false
};

const dialogReducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_DIALOG_OPEN:
      return {
        ...state,
        isDialogOpen: !state.isDialogOpen
      };
  }

  return state;
};

export default dialogReducer;
