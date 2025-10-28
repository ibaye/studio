'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { loans as initialLoans, books as initialBooks, type Loan, type Book } from '@/lib/data';

type LoanStatus = 'Dipinjam' | 'Dikembalikan' | 'Menunggu Persetujuan' | 'Ditolak';

interface LibraryContextType {
  loans: Loan[];
  books: Book[];
  requestLoan: (bookId: string, studentId: string) => void;
  approveLoan: (loanId: string) => void;
  rejectLoan: (loanId: string) => void;
  returnLoan: (loanId: string) => void;
  updateBook: (updatedBook: Book) => void;
  addBook: (newBook: Book) => void;
}

const LibraryContext = createContext<LibraryContextType | undefined>(undefined);

export const LibraryProvider = ({ children }: { children: ReactNode }) => {
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [books, setBooks] = useState<Book[]>(initialBooks);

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

  const updateBook = (updatedBook: Book) => {
    setBooks(prevBooks => 
      prevBooks.map(book => book.id === updatedBook.id ? updatedBook : book)
    );
  };
  
  const addBook = (newBook: Book) => {
    setBooks(prevBooks => [newBook, ...prevBooks]);
  };

  return (
    <LibraryContext.Provider value={{ loans, books, requestLoan, approveLoan, rejectLoan, returnLoan, updateBook, addBook }}>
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
