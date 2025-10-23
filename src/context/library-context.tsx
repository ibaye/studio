'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { loans as initialLoans, type Loan } from '@/lib/data';

type LoanStatus = 'Dipinjam' | 'Dikembalikan' | 'Menunggu Persetujuan' | 'Ditolak';

interface LibraryContextType {
  loans: Loan[];
  requestLoan: (bookId: string, studentId: string) => void;
  approveLoan: (loanId: string) => void;
  rejectLoan: (loanId: string) => void;
  returnLoan: (loanId: string) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider = ({ children }: { children: ReactNode }) => {
  const [loans, setLoans] = useState<Loan[]>(initialLoans);

  const requestLoan = (bookId: string, studentId: string) => {
    const newLoan: Loan = {
      id: `loan-${Date.now()}`,
      bookId,
      studentId,
      borrowDate: new Date().toISOString(),
      returnDate: null,
      status: 'Menunggu Persetujuan',
    };
    setLoans(prevLoans => [...prevLoans, newLoan]);
  };

  const updateLoanStatus = (loanId: string, status: LoanStatus, returnDate: string | null = null) => {
    setLoans(prevLoans =>
      prevLoans.map(loan =>
        loan.id === loanId ? { ...loan, status, returnDate } : loan
      )
    );
  };
  
  const approveLoan = (loanId: string) => {
     setLoans(prevLoans =>
      prevLoans.map(loan =>
        loan.id === loanId ? { ...loan, status: 'Dipinjam', borrowDate: new Date().toISOString() } : loan
      )
    );
  };

  const rejectLoan = (loanId: string) => {
     setLoans(prevLoans =>
      prevLoans.map(loan =>
        loan.id === loanId ? { ...loan, status: 'Ditolak' } : loan
      )
    );
  };

  const returnLoan = (loanId: string) => {
    updateLoanStatus(loanId, 'Dikembalikan', new Date().toISOString());
  };

  return (
    <LibraryContext.Provider value={{ loans, requestLoan, approveLoan, rejectLoan, returnLoan }}>
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (context === undefined) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};
