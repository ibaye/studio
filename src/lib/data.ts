export type Book = {
  id: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  category: 'SD' | 'SMP' | 'SMA' | 'Umum';
  stock: number;
  coverImageId: string;
};

export type Student = {
  id: string;
  nis: string;
  name: string;
  class: string;
  level: 'SD' | 'SMP' | 'SMA';
  registrationDate: Date;
};

export type Admin = {
  id: string;
  username: string;
  name: string;
};

export type Loan = {
  id: string;
  studentId: string;
  bookId: string;
  borrowDate: string;
  returnDate: string | null;
  status: 'Dipinjam' | 'Dikembalikan' | 'Menunggu Persetujuan';
};

export const admins: Admin[] = [
  { id: 'admin-1', username: 'pustakawan', name: 'Admin Perpustakaan' },
];

export const students: Student[] = [
  { id: 'student-1', nis: '1001', name: 'Budi Hartono', class: '5A', level: 'SD', registrationDate: new Date('2023-01-10') },
  { id: 'student-2', nis: '2002', name: 'Citra Lestari', class: '8B', level: 'SMP', registrationDate: new Date('2023-02-15') },
  { id: 'student-3', nis: '3003', name: 'Dian Saputra', class: '11 IPA 1', level: 'SMA', registrationDate: new Date('2023-03-20') },
  { id: 'student-4', nis: '1004', name: 'Eka Wijaya', class: '6C', level: 'SD', registrationDate: new Date('2023-04-25') },
];

export const books: Book[] = [
  { id: 'book-1', title: 'Petualangan di Negeri Awan', author: 'Andi F.', publisher: 'Gramedia', year: 2022, category: 'SD', stock: 5, coverImageId: 'book-cover-1' },
  { id: 'book-2', title: 'Mengenal Tata Surya', author: 'Dr. Rina', publisher: 'Erlangga', year: 2021, category: 'SD', stock: 3, coverImageId: 'book-cover-2' },
  { id: 'book-3', title: 'Senja di Ujung Cakrawala', author: 'Dewi K.', publisher: 'Mizan', year: 2020, category: 'SMP', stock: 7, coverImageId: 'book-cover-3' },
  { id: 'book-4', title: 'Sejarah Kemerdekaan Indonesia', author: 'Prof. B.S.', publisher: 'Balai Pustaka', year: 2018, category: 'SMA', stock: 4, coverImageId: 'book-cover-4' },
  { id: 'book-5', title: 'Matematika Dasar untuk Semua', author: 'Tim Eduka', publisher: 'Penerbit ITB', year: 2023, category: 'Umum', stock: 10, coverImageId: 'book-cover-5' },
  { id: 'book-6', title: 'Kumpulan Dongeng Nusantara', author: 'Cerita Rakyat', publisher: 'Bintang Pustaka', year: 2019, category: 'SD', stock: 8, coverImageId: 'book-cover-6' },
  { id: 'book-7', title: 'Biografi Pahlawan Revolusi', author: 'Tim Sejarawan', publisher: 'Kompas', year: 2017, category: 'SMA', stock: 2, coverImageId: 'book-cover-7' },
  { id: 'book-8', title: 'Gema Lirih Hujan', author: 'Sastra W.', publisher: 'Bentang Pustaka', year: 2022, category: 'Umum', stock: 6, coverImageId: 'book-cover-8' },
];

export const loans: Loan[] = [
  { id: 'loan-1', studentId: 'student-1', bookId: 'book-2', borrowDate: '2024-05-01', returnDate: '2024-05-08', status: 'Dikembalikan' },
  { id: 'loan-2', studentId: 'student-2', bookId: 'book-3', borrowDate: '2024-05-10', returnDate: null, status: 'Dipinjam' },
  { id: 'loan-3', studentId: 'student-3', bookId: 'book-4', borrowDate: '2024-05-12', returnDate: null, status: 'Dipinjam' },
  { id: 'loan-4', studentId: 'student-1', bookId: 'book-6', borrowDate: '2024-05-15', returnDate: null, status: 'Menunggu Persetujuan' },
];
