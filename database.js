const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function setupDatabase() {
  const db = await open({
    filename: './smart_system.db',
    driver: sqlite3.Database
  });

  // 1. Users Table (Students & Admins/Professors)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'student',
      isApproved BOOLEAN DEFAULT 0
    )
  `);

  // 2. Courses Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_code TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      credits INTEGER NOT NULL
    )
  `);

  // 3. Results Table (Links Students to Courses)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      score INTEGER NOT NULL,
      grade TEXT NOT NULL,
      FOREIGN KEY (student_id) REFERENCES users (id),
      FOREIGN KEY (course_id) REFERENCES courses (id)
    )
  `);

  console.log('SQLite Relational Database: Users, Courses, and Results tables are ready!');
  return db;
}

module.exports = setupDatabase;