export type Book = {
  id: string;
  title: string;
  author: string;
  publisher: string;
  year: number;
  stock: number;
  coverImageId: string;
  pages: number;
  synopsis: string;
};

export type Student = {
  id: string;
  nis: string;
  name: string;
  whatsapp: string;
  gender: 'Laki-laki' | 'Perempuan';
  bio: string;
  birthDate: Date;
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
  status: 'Dipinjam' | 'Dikembalikan' | 'Menunggu Persetujuan' | 'Ditolak';
};

export const admins: Admin[] = [
  { id: 'admin-1', username: 'admin123', name: 'Admin Perpustakaan' },
];

export const students: Student[] = [
  { id: 'student-1', nis: '2002', name: 'Citra Lestari', whatsapp: '081234567890', gender: 'Perempuan', bio: 'Tertarik dengan sejarah dan biografi.', birthDate: new Date('2011-08-22'), registrationDate: new Date('2023-02-15') },
  { id: 'student-2', nis: '2001', name: 'Budi Hartono', whatsapp: '081234567891', gender: 'Laki-laki', bio: 'Suka membaca buku fantasi dan sains.', birthDate: new Date('2011-03-12'), registrationDate: new Date('2023-01-10') },
  { id: 'student-3', nis: '2003', name: 'Dian Saputra', whatsapp: '081234567892', gender: 'Laki-laki', bio: 'Hobi bermain basket dan membaca komik.', birthDate: new Date('2010-05-01'), registrationDate: new Date('2023-03-20') },
  { id: 'student-4', nis: '2004', name: 'Eka Wijaya', whatsapp: '081234567893', gender: 'Perempuan', bio: 'Calon penulis novel di masa depan.', birthDate: new Date('2012-01-15'), registrationDate: new Date('2023-04-25') },
];

export const books: Book[] = [
  { id: 'book-1', title: 'Petualangan di Negeri Awan', author: 'Andi F.', publisher: 'Gramedia', year: 2022, stock: 6, coverImageId: 'book-cover-1', pages: 345, synopsis: 'Sebuah kisah epik tentang persahabatan dan keberanian di dunia yang penuh keajaiban. Ikuti perjalanan para pahlawan muda dalam mengungkap misteri Negeri Awan.' },
  { id: 'book-2', title: 'Mengenal Tata Surya', author: 'Dr. Rina', publisher: 'Erlangga', year: 2021, stock: 6, coverImageId: 'book-cover-2', pages: 345, synopsis: 'Jelajahi keajaiban luar angkasa, dari Matahari hingga planet-planet terjauh. Buku ini menyajikan fakta-fakta menakjubkan tentang tata surya dengan ilustrasi yang menarik.' },
  { id: 'book-3', title: 'Senja di Ujung Cakrawala', author: 'Dewi K.', publisher: 'Mizan', year: 2020, stock: 6, coverImageId: 'book-cover-3', pages: 345, synopsis: 'Novel remaja yang mengharukan tentang pencarian jati diri, cinta pertama, dan arti sebuah kehilangan. Sebuah cerita yang akan membekas di hati pembaca.' },
  { id: 'book-4', title: 'Sejarah Kemerdekaan Indonesia', author: 'Prof. B.S.', publisher: 'Balai Pustaka', year: 2018, stock: 6, coverImageId: 'book-cover-4', pages: 345, synopsis: 'Rangkuman lengkap perjuangan bangsa Indonesia dalam meraih kemerdekaan. Dilengkapi dengan foto-foto bersejarah dan narasi yang kuat dari para ahli.' },
  { id: 'book-5', title: 'Matematika Dasar untuk Semua', author: 'Tim Eduka', publisher: 'Penerbit ITB', year: 2023, stock: 6, coverImageId: 'book-cover-5', pages: 345, synopsis: 'Membuat matematika menjadi mudah dan menyenangkan. Buku ini mengupas konsep-konsep dasar dengan metode pembelajaran yang inovatif dan mudah dipahami.' },
  { id: 'book-6', title: 'Kumpulan Dongeng Nusantara', author: 'Cerita Rakyat', publisher: 'Bintang Pustaka', year: 2019, stock: 6, coverImageId: 'book-cover-6', pages: 345, synopsis: 'Koleksi cerita-cerita klasik dari berbagai daerah di Indonesia. Setiap dongeng mengandung pesan moral dan kearifan lokal yang tak lekang oleh waktu.' },
  { id: 'book-7', title: 'Biografi Pahlawan Revolusi', author: 'Tim Sejarawan', publisher: 'Kompas', year: 2017, stock: 6, coverImageId: 'book-cover-7', pages: 345, synopsis: 'Mengenal lebih dekat sosok-sosok pahlawan yang gugur dalam peristiwa G30S/PKI. Buku ini mengungkap sisi humanis dan perjuangan mereka bagi bangsa.' },
  { id: 'book-8', title: 'Gema Lirih Hujan', author: 'Sastra W.', publisher: 'Bentang Pustaka', year: 2022, stock: 6, coverImageId: 'book-cover-8', pages: 345, synopsis: 'Kumpulan puisi tentang alam, kehidupan, dan renungan. Setiap baitnya mengajak pembaca untuk meresapi keindahan dalam kesederhanaan di sekitar kita.' },
];

export const loans: Loan[] = [
  { id: 'loan-1', studentId: 'student-2', bookId: 'book-2', borrowDate: '2024-05-01', returnDate: '2024-05-08', status: 'Dikembalikan' },
  { id: 'loan-2', studentId: 'student-1', bookId: 'book-3', borrowDate: '2024-05-10', returnDate: null, status: 'Dipinjam' },
  { id: 'loan-3', studentId: 'student-3', bookId: 'book-4', borrowDate: '2024-05-12', returnDate: null, status: 'Dipinjam' },
];
