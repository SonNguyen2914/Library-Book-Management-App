// Database types matching Supabase schema

export type Student = {
  id: string; // UUID
  student_id: string;
  first_name: string;
  middle_name: string | null;
  last_name: string;
  class: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  created_at: string;
  updated_at: string;
};

export type Book = {
  id: string; // UUID
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  assigned_to_student_id: string | null;
  assigned_at: string | null;
  created_at: string;
  updated_at: string;
};

export type BookLoan = {
  id: string; // UUID
  book_id: string;
  student_id: string;
  issued_at: string;
  returned_at: string | null;
  created_at: string;
};

// Insert types (without auto-generated fields)
export type StudentInsert = Omit<Student, "id" | "created_at" | "updated_at">;
export type StudentUpdate = Partial<StudentInsert>;

export type BookInsert = Omit<Book, "id" | "created_at" | "updated_at">;
export type BookUpdate = Partial<BookInsert>;
