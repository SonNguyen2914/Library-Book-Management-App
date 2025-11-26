-- Supabase Seed Data for Library Book Management System
-- Run this AFTER schema.sql in Supabase SQL Editor

------------------------------------------------------------
-- STUDENTS (CS4080 and CS3650)
------------------------------------------------------------
INSERT INTO students (student_id, first_name, middle_name, last_name, class, address, city, state, pincode, phone)
VALUES
-- CS4080 students
('0001', 'Nicholas',  NULL, 'Perez',        'CS4080', 'Cal Poly Pomona - Student 0001', 'Pomona', 'CA', '91768', '9095550101'),
('0002', 'Vincent',   NULL, 'Perez',        'CS4080', 'Cal Poly Pomona - Student 0002', 'Pomona', 'CA', '91768', '9095550102'),
('0003', 'Bradley',   NULL, 'Phan',         'CS4080', 'Cal Poly Pomona - Student 0003', 'Pomona', 'CA', '91768', '9095550103'),
('0004', 'Nolan',     NULL, 'Phan',         'CS4080', 'Cal Poly Pomona - Student 0004', 'Pomona', 'CA', '91768', '9095550104'),
('0005', 'Sergio',    NULL, 'Prestegui',    'CS4080', 'Cal Poly Pomona - Student 0005', 'Pomona', 'CA', '91768', '9095550105'),
('0006', 'Carlos',    NULL, 'Rivas',        'CS4080', 'Cal Poly Pomona - Student 0006', 'Pomona', 'CA', '91768', '9095550106'),
('0007', 'Gabriel',   NULL, 'Robles',       'CS4080', 'Cal Poly Pomona - Student 0007', 'Pomona', 'CA', '91768', '9095550107'),
('0008', 'Harman',    NULL, 'Sekhon',       'CS4080', 'Cal Poly Pomona - Student 0008', 'Pomona', 'CA', '91768', '9095550108'),
('0009', 'Stella',    NULL, 'Sinlao',       'CS4080', 'Cal Poly Pomona - Student 0009', 'Pomona', 'CA', '91768', '9095550109'),
('0010', 'Dachi',     NULL, 'Sirbiladze',   'CS4080', 'Cal Poly Pomona - Student 0010', 'Pomona', 'CA', '91768', '9095550110'),
('0011', 'Jacob',     NULL, 'Takaoka',      'CS4080', 'Cal Poly Pomona - Student 0011', 'Pomona', 'CA', '91768', '9095550111'),
('0012', 'Jimmy',     NULL, 'Thai',         'CS4080', 'Cal Poly Pomona - Student 0012', 'Pomona', 'CA', '91768', '9095550112'),
('0013', 'Farid',     NULL, 'Vakili',       'CS4080', 'Cal Poly Pomona - Student 0013', 'Pomona', 'CA', '91768', '9095550113'),
('0014', 'Nicholas',  NULL, 'Magtangob',    'CS4080', 'Cal Poly Pomona - Student 0014', 'Pomona', 'CA', '91768', '9095550114'),
('0015', 'Jayden',    NULL, 'Mai',          'CS4080', 'Cal Poly Pomona - Student 0015', 'Pomona', 'CA', '91768', '9095550115'),
('0016', 'Aaron',     NULL, 'Manoj',        'CS4080', 'Cal Poly Pomona - Student 0016', 'Pomona', 'CA', '91768', '9095550116'),
('0017', 'Ashley',    NULL, 'Mapes',        'CS4080', 'Cal Poly Pomona - Student 0017', 'Pomona', 'CA', '91768', '9095550117'),
('0018', 'Theodore',  NULL, 'Nakfoor',      'CS4080', 'Cal Poly Pomona - Student 0018', 'Pomona', 'CA', '91768', '9095550118'),
('0019', 'Elvin',     'Thinh', 'Nguyen',    'CS4080', 'Cal Poly Pomona - Student 0019', 'Pomona', 'CA', '91768', '9095550119'),
('0020', 'Jayden',    NULL, 'Nguyen',       'CS4080', 'Cal Poly Pomona - Student 0020', 'Pomona', 'CA', '91768', '9095550120'),
('0021', 'Justin',    NULL, 'Nguyen',       'CS4080', 'Cal Poly Pomona - Student 0021', 'Pomona', 'CA', '91768', '9095550121'),
('0022', 'Son',       NULL, 'Nguyen',       'CS4080', 'Cal Poly Pomona - Student 0022', 'Pomona', 'CA', '91768', '9095550122'),
('0023', 'Thong',     NULL, 'Nguyen',       'CS4080', 'Cal Poly Pomona - Student 0023', 'Pomona', 'CA', '91768', '9095550123'),
('0024', 'Michelle',  NULL, 'Paino',        'CS4080', 'Cal Poly Pomona - Student 0024', 'Pomona', 'CA', '91768', '9095550124'),
('0025', 'Keith',     NULL, 'Park',         'CS4080', 'Cal Poly Pomona - Student 0025', 'Pomona', 'CA', '91768', '9095550125'),
('0026', 'Ian',       'Carlo', 'Dellosa',   'CS4080', 'Cal Poly Pomona - Student 0026', 'Pomona', 'CA', '91768', '9095550126'),
('0027', 'Tristan',   NULL, 'Duong',        'CS4080', 'Cal Poly Pomona - Student 0027', 'Pomona', 'CA', '91768', '9095550127'),
('0028', 'Landon',    NULL, 'Escorcio',     'CS4080', 'Cal Poly Pomona - Student 0028', 'Pomona', 'CA', '91768', '9095550128'),
('0029', 'Cameron',   NULL, 'Frazier',      'CS4080', 'Cal Poly Pomona - Student 0029', 'Pomona', 'CA', '91768', '9095550129'),
('0030', 'Logan',     NULL, 'Gravitt',      'CS4080', 'Cal Poly Pomona - Student 0030', 'Pomona', 'CA', '91768', '9095550130'),
('0031', 'Caitlyn',   NULL, 'Hue',          'CS4080', 'Cal Poly Pomona - Student 0031', 'Pomona', 'CA', '91768', '9095550131'),
('0032', 'Roshan',    NULL, 'Karimi',       'CS4080', 'Cal Poly Pomona - Student 0032', 'Pomona', 'CA', '91768', '9095550132'),
('0033', 'Brian',     NULL, 'Khuu',         'CS4080', 'Cal Poly Pomona - Student 0033', 'Pomona', 'CA', '91768', '9095550133'),
('0034', 'Brad',      NULL, 'Kim',          'CS4080', 'Cal Poly Pomona - Student 0034', 'Pomona', 'CA', '91768', '9095550134'),
('0035', 'Vincent',   NULL, 'Lee',          'CS4080', 'Cal Poly Pomona - Student 0035', 'Pomona', 'CA', '91768', '9095550135'),
('0036', 'Kikie',     NULL, 'Liu',          'CS4080', 'Cal Poly Pomona - Student 0036', 'Pomona', 'CA', '91768', '9095550136'),
('0037', 'Joseline',  NULL, 'Ly',           'CS4080', 'Cal Poly Pomona - Student 0037', 'Pomona', 'CA', '91768', '9095550137'),
('0038', 'Jesus',     NULL, 'Macias',       'CS4080', 'Cal Poly Pomona - Student 0038', 'Pomona', 'CA', '91768', '9095550138'),
('0039', 'Jed',       NULL, 'Alconcher',    'CS4080', 'Cal Poly Pomona - Student 0039', 'Pomona', 'CA', '91768', '9095550139'),
('0040', 'Adrian',    NULL, 'Alcoreza',     'CS4080', 'Cal Poly Pomona - Student 0040', 'Pomona', 'CA', '91768', '9095550140'),
('0041', 'Sayumi',    NULL, 'Amarasinghe',  'CS4080', 'Cal Poly Pomona - Student 0041', 'Pomona', 'CA', '91768', '9095550141'),
('0042', 'Aaron',     NULL, 'Aramburo',     'CS4080', 'Cal Poly Pomona - Student 0042', 'Pomona', 'CA', '91768', '9095550142'),
('0043', 'Aldo',      NULL, 'Avila',        'CS4080', 'Cal Poly Pomona - Student 0043', 'Pomona', 'CA', '91768', '9095550143'),
('0044', 'Peter',     NULL, 'Bahariance',   'CS4080', 'Cal Poly Pomona - Student 0044', 'Pomona', 'CA', '91768', '9095550144'),
('0045', 'Joshua',    NULL, 'Beauchamp',    'CS4080', 'Cal Poly Pomona - Student 0045', 'Pomona', 'CA', '91768', '9095550145'),
('0046', 'Julian',    NULL, 'Cabello',      'CS4080', 'Cal Poly Pomona - Student 0046', 'Pomona', 'CA', '91768', '9095550146'),
('0047', 'David',     NULL, 'Carbajal',     'CS4080', 'Cal Poly Pomona - Student 0047', 'Pomona', 'CA', '91768', '9095550147'),
('0048', 'Britney',   NULL, 'Collier',      'CS4080', 'Cal Poly Pomona - Student 0048', 'Pomona', 'CA', '91768', '9095550148'),
('0049', 'Blake',     NULL, 'Costello',     'CS4080', 'Cal Poly Pomona - Student 0049', 'Pomona', 'CA', '91768', '9095550149'),

-- CS3650 students
('0050', 'Sam',       NULL, 'Ly',           'CS3650', 'Cal Poly Pomona - Student 0050', 'Pomona', 'CA', '91768', '9095550150'),
('0051', 'Ethan',     NULL, 'Ngo',          'CS3650', 'Cal Poly Pomona - Student 0051', 'Pomona', 'CA', '91768', '9095550151'),
('0052', 'Josiah',    NULL, 'Unknown',      'CS3650', 'Cal Poly Pomona - Student 0052', 'Pomona', 'CA', '91768', '9095550152'),
('0053', 'Alan',      NULL, 'Hoang',        'CS3650', 'Cal Poly Pomona - Student 0053', 'Pomona', 'CA', '91768', '9095550153'),
('0054', 'Tri',       NULL, 'Tran',         'CS3650', 'Cal Poly Pomona - Student 0054', 'Pomona', 'CA', '91768', '9095550154');

------------------------------------------------------------
-- BOOKS
------------------------------------------------------------
INSERT INTO books (title, author, publisher, isbn)
VALUES
('How To "Un-Cooked" as a CS Students', 'Discordo Anonymouso', 'CalPoli', '978067676767'),
('Algorithms for Surviving Group Projects', 'Alan TungTungTungSahur', 'CalPoli', '978000000067'),
('Version Control Your Life', 'Linus Pushvald', 'CalPoli', '978000000673'),
('Intro to Procrastination', 'Lazy Eval', 'CalPoli', '978000006700'),
('Operating Systems and Overnight Systems', 'Dijkstra Nightshift', 'CalPoli', '978000670000'),
('Never Gonna Give You Errors, Never Gonna Let Server Down', 'Rixk Ashlei', 'CalPoli', '978000067846'),
('Database Systems: Why Your Query is Failing (Like Your Grades)', 'Edgar Coddish', 'CalPoli', '978670000000'),
('Machine Learning to Pass the Final', 'Grace Hopperton', 'CalPoli', '978012345008'),
('Discrete Math and Indiscrete Panic', 'George Booleman', 'CalPoli', '978676700009'),
('Introduction to Algorithms', 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein', 'MIT Press', '9780262046305'),
('Clean Code: A Handbook of Agile Software Craftsmanship', 'Robert C. Martin', 'Prentice Hall', '9780132350884'),
('The Pragmatic Programmer: Your Journey to Mastery', 'Andrew Hunt, David Thomas', 'Addison-Wesley', '9780135957059'),
('Structure and Interpretation of Computer Programs', 'Harold Abelson, Gerald Jay Sussman, Julie Sussman', 'MIT Press', '9780262510875'),
('Operating System Concepts', 'Abraham Silberschatz, Peter B. Galvin, Greg Gagne', 'Wiley', '9781119800361');
