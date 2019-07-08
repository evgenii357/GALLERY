import React from 'react';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';

import LoginForm from './components/LoginForm/LoginForm';
import Account from './components/Account';
import { connect } from 'react-redux';

import { logIn, logOut } from './store/auth/actions';

const App = props => {
  const isAuthed = props.isAuthed;

  return isAuthed === true ? <div>Logged</div> : <LoginForm />;
};

const mapStateToProps = state => {
  return {
    isAuthed: state.auth.isAuthed
  };
};

const wrappedApp = connect(mapStateToProps)(App);

export default wrappedApp;
