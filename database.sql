-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    gender CHAR(1) CHECK (gender IN ('M', 'F')) NOT NULL,
    birthdate DATE NOT NULL,
    is_admin BOOLEAN NOT NULL DEFAULT FALSE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_is_admin ON users(is_admin);
CREATE INDEX IF NOT EXISTS idx_users_birthdate ON users(birthdate);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users("createdAt");

-- Sample data

INSERT INTO users (username, password, first_name, last_name, gender, birthdate, is_admin, "createdAt", "updatedAt") VALUES

('johndoe', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'John', 'Doe', 'M', '1985-03-15', false, NOW(), NOW()),
('janesmith', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Jane', 'Smith', 'F', '1992-07-22', false, NOW(), NOW()),
('mikejohnson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Mike', 'Johnson', 'M', '1988-11-08', false, NOW(), NOW()),
('sarahwilson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Sarah', 'Wilson', 'F', '1995-02-14', false, NOW(), NOW()),
('davidbrown', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'David', 'Brown', 'M', '1987-09-30', false, NOW(), NOW()),
('emilydavis', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Emily', 'Davis', 'F', '1991-12-03', false, NOW(), NOW()),
('chrislee', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Chris', 'Lee', 'M', '1993-05-18', false, NOW(), NOW()),
('lisagarcia', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Lisa', 'Garcia', 'F', '1989-08-25', false, NOW(), NOW()),
('robertmiller', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Robert', 'Miller', 'M', '1984-01-12', false, NOW(), NOW()),
('jessicamoore', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Jessica', 'Moore', 'F', '1996-04-07', false, NOW(), NOW()),
('alicejones', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Alice', 'Jones', 'F', '1990-06-12', false, NOW(), NOW()),
('tomwilliams', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Tom', 'Williams', 'M', '1986-04-23', false, NOW(), NOW()),
('mariamartinez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Maria', 'Martinez', 'F', '1994-09-17', false, NOW(), NOW()),
('kevintaylor', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Kevin', 'Taylor', 'M', '1983-12-05', false, NOW(), NOW()),
('amandaanderson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Amanda', 'Anderson', 'F', '1997-02-28', false, NOW(), NOW()),
('jamesthomas', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'James', 'Thomas', 'M', '1989-10-14', false, NOW(), NOW()),
('laurajackson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Laura', 'Jackson', 'F', '1991-01-20', false, NOW(), NOW()),
('danielwhite', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Daniel', 'White', 'M', '1987-07-31', false, NOW(), NOW()),
('rachelharris', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Rachel', 'Harris', 'F', '1993-05-09', false, NOW(), NOW()),
('matthewmartin', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Matthew', 'Martin', 'M', '1985-11-25', false, NOW(), NOW()),
('stephaniegreen', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Stephanie', 'Green', 'F', '1992-08-16', false, NOW(), NOW()),
('andrewwalker', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Andrew', 'Walker', 'M', '1984-03-04', false, NOW(), NOW()),
('nicolehall', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Nicole', 'Hall', 'F', '1995-12-11', false, NOW(), NOW()),
('brianallen', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Brian', 'Allen', 'M', '1988-06-19', false, NOW(), NOW()),
('heatheryoung', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Heather', 'Young', 'F', '1990-04-26', false, NOW(), NOW()),
('joshuaking', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Joshua', 'King', 'M', '1987-01-13', false, NOW(), NOW()),
('amywright', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Amy', 'Wright', 'F', '1994-10-08', false, NOW(), NOW()),
('justinlopez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Justin', 'Lopez', 'M', '1986-02-15', false, NOW(), NOW()),
('kimberlyhill', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Kimberly', 'Hill', 'F', '1991-09-22', false, NOW(), NOW()),
('zacharyramirez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Zachary', 'Ramirez', 'M', '1985-07-03', false, NOW(), NOW()),
('melissascott', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Melissa', 'Scott', 'F', '1996-11-30', false, NOW(), NOW()),
('tylercampbell', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Tyler', 'Campbell', 'M', '1989-03-17', false, NOW(), NOW()),
('brittanymitchell', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Brittany', 'Mitchell', 'F', '1993-12-24', false, NOW(), NOW()),
('benjaminperez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Benjamin', 'Perez', 'M', '1987-08-06', false, NOW(), NOW()),
('samantharoberts', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Samantha', 'Roberts', 'F', '1990-05-14', false, NOW(), NOW()),
('nathanturner', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Nathan', 'Turner', 'M', '1984-01-21', false, NOW(), NOW()),
('crystalphillips', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Crystal', 'Phillips', 'F', '1992-10-27', false, NOW(), NOW()),
('aaronparker', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Aaron', 'Parker', 'M', '1986-06-18', false, NOW(), NOW()),
('rebeccaevans', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Rebecca', 'Evans', 'F', '1995-03-10', false, NOW(), NOW()),
('coreycollins', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Corey', 'Collins', 'M', '1988-12-07', false, NOW(), NOW()),
('lindaedwards', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Linda', 'Edwards', 'F', '1983-04-29', false, NOW(), NOW()),
('gregorystewart', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Gregory', 'Stewart', 'M', '1991-01-16', false, NOW(), NOW()),
('dianasanchez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Diana', 'Sanchez', 'F', '1987-09-12', false, NOW(), NOW()),
('adammorris', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Adam', 'Morris', 'M', '1994-07-05', false, NOW(), NOW()),
('michellerodriguez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Michelle', 'Rodriguez', 'F', '1989-11-23', false, NOW(), NOW()),
('ryanlewis', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Ryan', 'Lewis', 'M', '1985-02-18', false, NOW(), NOW()),
('angelarobinson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Angela', 'Robinson', 'F', '1993-08-14', false, NOW(), NOW()),
('kyleclark', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Kyle', 'Clark', 'M', '1990-12-01', false, NOW(), NOW()),
('tamarahernandez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Tamara', 'Hernandez', 'F', '1986-05-08', false, NOW(), NOW()),
('jeremywright', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Jeremy', 'Wright', 'M', '1992-03-26', false, NOW(), NOW()),
('vanessalopez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Vanessa', 'Lopez', 'F', '1988-10-13', false, NOW(), NOW()),
('brucemoore', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Bruce', 'Moore', 'M', '1984-07-20', false, NOW(), NOW()),
('kathleennelson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Kathleen', 'Nelson', 'F', '1995-04-15', false, NOW(), NOW()),
('terrybaker', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Terry', 'Baker', 'M', '1987-11-02', false, NOW(), NOW()),
('dorothygonzalez', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Dorothy', 'Gonzalez', 'F', '1991-06-29', false, NOW(), NOW()),
('seanpeterson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Sean', 'Peterson', 'M', '1989-01-25', false, NOW(), NOW()),
('juliealexander', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Julie', 'Alexander', 'F', '1994-09-11', false, NOW(), NOW()),
('carljames', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Carl', 'James', 'M', '1986-12-28', false, NOW(), NOW()),
('rachelthompson', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Rachel', 'Thompson', 'F', '1990-08-04', false, NOW(), NOW()),
('frankgarcia', '$2b$12$hKuJcJrVm4/Yn3tyxSXbNu4wlcnvqRe0tq/UHm.3VakK4jvRxo21m', 'Frank', 'Garcia', 'M', '1985-05-21', false, NOW(), NOW())
ON CONFLICT (username) DO NOTHING;
