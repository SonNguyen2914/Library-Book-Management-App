-- Supabase Schema for Library Book Management System
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor > New Query)

------------------------------------------------------------
-- STUDENTS
------------------------------------------------------------
CREATE TABLE students (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id      VARCHAR(10) UNIQUE NOT NULL,   -- '0001', '0002', etc.
    first_name      TEXT NOT NULL,
    middle_name     TEXT,
    last_name       TEXT NOT NULL,
    class           TEXT NOT NULL,                 -- e.g. 'CS4080', 'CS3650'
    address         TEXT NOT NULL,
    city            TEXT NOT NULL,
    state           TEXT NOT NULL,
    pincode         VARCHAR(10) NOT NULL,
    phone           VARCHAR(20) NOT NULL,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT chk_pincode_numeric
        CHECK (pincode ~ '^[0-9]+$'),
    CONSTRAINT chk_phone_format
        CHECK (phone ~ '^[0-9+\-\s()]{7,}$')
);

------------------------------------------------------------
-- BOOKS
------------------------------------------------------------
CREATE TABLE books (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title                   TEXT NOT NULL,
    author                  TEXT NOT NULL,
    publisher               TEXT NOT NULL,
    isbn                    VARCHAR(32) UNIQUE NOT NULL,
    assigned_to_student_id  UUID REFERENCES students(id) ON DELETE SET NULL,
    assigned_at             TIMESTAMPTZ,
    created_at              TIMESTAMPTZ DEFAULT NOW(),
    updated_at              TIMESTAMPTZ DEFAULT NOW()
);

------------------------------------------------------------
-- BOOK LOANS (history table)
------------------------------------------------------------
CREATE TABLE book_loans (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    book_id     UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
    student_id  UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    issued_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    returned_at TIMESTAMPTZ,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- At most one active (unreturned) loan per book
CREATE UNIQUE INDEX uq_active_loan_per_book
    ON book_loans(book_id)
    WHERE returned_at IS NULL;

------------------------------------------------------------
-- INDEXES for better query performance
------------------------------------------------------------
CREATE INDEX idx_students_student_id ON students(student_id);
CREATE INDEX idx_students_class ON students(class);
CREATE INDEX idx_books_assigned ON books(assigned_to_student_id);
CREATE INDEX idx_books_isbn ON books(isbn);
CREATE INDEX idx_book_loans_book ON book_loans(book_id);
CREATE INDEX idx_book_loans_student ON book_loans(student_id);

------------------------------------------------------------
-- UPDATED_AT TRIGGER FUNCTION
------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to students
CREATE TRIGGER students_updated_at
    BEFORE UPDATE ON students
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

-- Apply trigger to books
CREATE TRIGGER books_updated_at
    BEFORE UPDATE ON books
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- For a simple admin-only app, we allow authenticated users full access
------------------------------------------------------------
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE book_loans ENABLE ROW LEVEL SECURITY;

-- Policy: Authenticated users can do everything
CREATE POLICY "Authenticated users can view students"
    ON students FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can insert students"
    ON students FOR INSERT
    TO authenticated
    WITH CHECK (true);

CREATE POLICY "Authenticated users can update students"
    ON students FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Authenticated users can delete students"
    ON students FOR DELETE
    TO authenticated
    USING (true);

-- Books policies
CREATE POLICY "Authenticated users can view books"
    ON books FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can insert books"
    ON books FOR INSERT
    TO authenticated
    WITH CHECK (true);

CREATE POLICY "Authenticated users can update books"
    ON books FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Authenticated users can delete books"
    ON books FOR DELETE
    TO authenticated
    USING (true);

-- Book loans policies
CREATE POLICY "Authenticated users can view book_loans"
    ON book_loans FOR SELECT
    TO authenticated
    USING (true);

CREATE POLICY "Authenticated users can insert book_loans"
    ON book_loans FOR INSERT
    TO authenticated
    WITH CHECK (true);

CREATE POLICY "Authenticated users can update book_loans"
    ON book_loans FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Authenticated users can delete book_loans"
    ON book_loans FOR DELETE
    TO authenticated
    USING (true);
