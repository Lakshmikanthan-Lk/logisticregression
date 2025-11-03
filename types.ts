
export type Page = 'Dashboard' | 'Members' | 'Sports' | 'Trainers' | 'Payments' | 'Reports';

export interface Member {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  joinDate: string;
  membershipType: 'Annual' | 'Monthly' | 'Quarterly';
}

export interface Sport {
  id: string;
  name: string;
  description: string;
  fee: number;
  duration: number; // in months
}

export interface Trainer {
  id: string;
  name: string;
  experience: number; // in years
  sportId: string;
  contact: string;
}

export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  date: string;
  paymentMode: 'Cash' | 'Credit Card' | 'Online';
  status: 'Paid' | 'Pending';
}

export interface Enrollment {
    enrollId: string;
    memberId: string;
    sportId: string;
    trainerId: string;
    joinDate: string;
    status: 'Active' | 'Inactive';
}
