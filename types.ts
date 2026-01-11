
export interface FormData {
  fullName: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  guideCode: string;
}

export interface FormErrors {
  [key: string]: string;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';
