import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LoanFormState {
  applicationType: string;
  loanPurpose: string;
  source: string;
  paymentMethod: string;
  rateType: string;
  loanAmount: string;
  loanTerm: string;
}

const initialState: LoanFormState = {
  applicationType: '',
  loanPurpose: '',
  source: '',
  paymentMethod: 'Autopay',
  rateType: '',
  loanAmount: '',
  loanTerm: '',
};

// Load from localStorage only in the browser
const loadInitialState = (): LoanFormState => {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    const savedForm = localStorage.getItem('loanForm');
    return savedForm ? JSON.parse(savedForm) : initialState;
  }
  return initialState;
};

const loanFormSlice = createSlice({
  name: 'loanForm',
  initialState: loadInitialState(),
  reducers: {
    updateForm: (state, action: PayloadAction<Partial<LoanFormState>>) => {
      Object.assign(state, action.payload);
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('loanForm', JSON.stringify(state));
      }
    },
    resetLoanForm: () => {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.removeItem('loanForm'); 
      }
      return initialState; 
    },
  },
});

export const { updateForm, resetLoanForm } = loanFormSlice.actions;

export default loanFormSlice.reducer;
