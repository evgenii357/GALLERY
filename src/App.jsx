import React from 'react';
// import Button from '@material-ui/core/Button';
// import TextField from '@material-ui/core/TextField';
// import Dialog from '@material-ui/core/Dialog';
// import DialogActions from '@material-ui/core/DialogActions';
// import DialogContent from '@material-ui/core/DialogContent';
// import DialogContentText from '@material-ui/core/DialogContentText';
// import DialogTitle from '@material-ui/core/DialogTitle';

import WrappedLoginForm from './components/LoginForm/LoginForm';
import WrappedAccount from './components/Account';
import { connect } from 'react-redux';

const App = ({ currentUser }) => {
  // console.log(currentUser);
  return currentUser === null ? <WrappedLoginForm /> : <WrappedAccount />;
};

const mapStateToProps = state => {
  return {
    currentUser: state.auth.currentUser
  };
};

const WrappedApp = connect(mapStateToProps)(App);

export default WrappedApp;
