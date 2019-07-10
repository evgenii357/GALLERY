import React from 'react';
// import Button from '@material-ui/core/Button';
// import TextField from '@material-ui/core/TextField';
// import Dialog from '@material-ui/core/Dialog';
// import DialogActions from '@material-ui/core/DialogActions';
// import DialogContent from '@material-ui/core/DialogContent';
// import DialogContentText from '@material-ui/core/DialogContentText';
// import DialogTitle from '@material-ui/core/DialogTitle';

import WrappedLoginForm from './components/LoginForm/LoginForm';
import WrappedAccount from './components/Account/Account';
import { connect } from 'react-redux';

interface app {
  currentUser: object,
  isAuthed: boolean,
  login: string
}

const App = ({ currentUser, isAuthed, login }: app) => {
  return currentUser === null ? <WrappedLoginForm /> : <WrappedAccount />;
};

const mapStateToProps = (state: any) => {
  return {
    currentUser: state.auth.currentUser
  };
};

const WrappedApp = connect(mapStateToProps)(App);

export default WrappedApp;
