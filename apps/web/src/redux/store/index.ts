import { configureStore } from '@reduxjs/toolkit';
import loanFormReducer from './loanFormSlice';
import PersonalInfoReducer from './personalInfoSlice';
import SecurityInfoReducer from './securityInfoSlice';
import ConfirmReducer from './confirmSlice';
import UserReducer from './userSlice';

const store = configureStore({
  reducer: {
    loanForm: loanFormReducer,
    personalinfo: PersonalInfoReducer,
    securityinfo: SecurityInfoReducer,
    confirm: ConfirmReducer,
    user:UserReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
