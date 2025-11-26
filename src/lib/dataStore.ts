import { supabase } from "./supabase";
import type { Book, Student, BookInsert, StudentInsert } from "./types";

// ============ STUDENTS ============

export async function fetchStudents(): Promise<Student[]> {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("student_id", { ascending: true });

  if (error) {
    console.error("Error fetching students:", error);
    return [];
  }
  return data || [];
}

export async function fetchStudentById(id: string): Promise<Student | null> {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching student:", error);
    return null;
  }
  return data;
}

export async function createStudent(
  student: Omit<StudentInsert, "student_id">
): Promise<{ data: Student | null; error: string | null }> {
  // Generate next student_id
  const { data: maxStudent } = await supabase
    .from("students")
    .select("student_id")
    .order("student_id", { ascending: false })
    .limit(1)
    .single();

  let nextId = "0001";
  if (maxStudent?.student_id) {
    const num = parseInt(maxStudent.student_id, 10);
    nextId = String(num + 1).padStart(4, "0");
  }

  const { data, error } = await supabase
    .from("students")
    .insert({ ...student, student_id: nextId })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }
  return { data, error: null };
}

export async function updateStudent(
  id: string,
  updates: Partial<StudentInsert>
): Promise<{ error: string | null }> {
  const { error } = await supabase
    .from("students")
    .update(updates)
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }
  return { error: null };
}

export async function deleteStudent(
  id: string
): Promise<{ error: string | null }> {
  const { error } = await supabase.from("students").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }
  return { error: null };
}

// ============ BOOKS ============

export async function fetchBooks(): Promise<Book[]> {
  const { data, error } = await supabase
    .from("books")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching books:", error);
    return [];
  }
  return data || [];
}

export async function fetchBookById(id: string): Promise<Book | null> {
  const { data, error } = await supabase
    .from("books")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching book:", error);
    return null;
  }
  return data;
}

export async function createBook(
  book: Omit<BookInsert, "assigned_to_student_id" | "assigned_at">
): Promise<{ data: Book | null; error: string | null }> {
  const { data, error } = await supabase
    .from("books")
    .insert({
      ...book,
      assigned_to_student_id: null,
      assigned_at: null,
    })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }
  return { data, error: null };
}

export async function updateBook(
  id: string,
  updates: Partial<BookInsert>
): Promise<{ error: string | null }> {
  const { error } = await supabase.from("books").update(updates).eq("id", id);

  if (error) {
    return { error: error.message };
  }
  return { error: null };
}

export async function deleteBook(id: string): Promise<{ error: string | null }> {
  const { error } = await supabase.from("books").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }
  return { error: null };
}

// ============ ISSUE / RETURN BOOKS ============

export async function issueBook(
  bookId: string,
  studentId: string
): Promise<{ error: string | null }> {
  const { error } = await supabase
    .from("books")
    .update({
      assigned_to_student_id: studentId,
      assigned_at: new Date().toISOString(),
    })
    .eq("id", bookId);

  if (error) {
    return { error: error.message };
  }

  // Also create a loan record
  await supabase.from("book_loans").insert({
    book_id: bookId,
    student_id: studentId,
    issued_at: new Date().toISOString(),
  });

  return { error: null };
}

export async function returnBook(
  bookId: string
): Promise<{ error: string | null }> {
  // Get current assignment to find the loan record
  const { data: book } = await supabase
    .from("books")
    .select("assigned_to_student_id")
    .eq("id", bookId)
    .single();

  // Clear book assignment
  const { error } = await supabase
    .from("books")
    .update({
      assigned_to_student_id: null,
      assigned_at: null,
    })
    .eq("id", bookId);

  if (error) {
    return { error: error.message };
  }

  // Update loan record with return date
  if (book?.assigned_to_student_id) {
    await supabase
      .from("book_loans")
      .update({ returned_at: new Date().toISOString() })
      .eq("book_id", bookId)
      .eq("student_id", book.assigned_to_student_id)
      .is("returned_at", null);
  }

  return { error: null };
}

// ============ CHECK ISBN ============

export async function checkIsbnExists(
  isbn: string,
  excludeBookId?: string
): Promise<boolean> {
  let query = supabase.from("books").select("id").eq("isbn", isbn);

  if (excludeBookId) {
    query = query.neq("id", excludeBookId);
  }

  const { data } = await query;
  return (data?.length || 0) > 0;
}
