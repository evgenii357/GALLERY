import React from 'react';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';

import WrappedLoginForm from './components/LoginForm/LoginForm';
import WrappedAccount from './components/Account/Account';
import { connect } from 'react-redux';

const App = ({ isAuthed, login }) => {
  return isAuthed === true ? <WrappedAccount /> : <WrappedLoginForm />;
};

const mapStateToProps = state => {
  return {
    isAuthed: state.auth.isAuthed
  };
};

const wrappedApp = connect(mapStateToProps)(App);

export default wrappedApp;
