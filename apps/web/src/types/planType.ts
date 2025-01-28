export interface InvestmentJoinedData {
  id: number;
  userId: number;
  fullName: string;
  planName: string;
  phone: string;
  email: string;
  status: string;
  updatedAt?:string;
  createdAt?:string;
  price?:number;
  state?:string;
  streetAddress?:string;
  city?:string;
  zipCode?:number;
}


export interface LoanDetails {
  id: number;
  amount: number;
  interest: number;
  paymentMethod: string;
  applicationType: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    streetAddress: string;
    dateOfBirth: string;
    maritialState: string;
    occupation: string;
    presentEmployer: string;
    yearlyIncome: number;
    monthlyIncome: number;
    zipCode: string;
    livedInAddress: string;
  };
  purpose: string;
  securityInfo: {
    collateralDescription: string;
    collateralType: string;
    estimatedValue: number;
    guarantorsContact: string;
    guarantorsName: string;
    guarantorsRelationship: string;
  };
  status: string;
  term: string;
  createdAt: string;
  hearAboutUs: string;
  loanId: number;
  userId: number;
}