const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

// 1. Connect directly to your SQLite database file
const db = new sqlite3.Database('./smart_system.db');

async function forceAdminAccount() {
  // --- SET YOUR ADMIN CREDENTIALS HERE ---
  const adminEmail = 'admin@smart.com';
  const plainTextPassword = 'password123'; // You will type this on the website

  try {
    console.log('Encrypting password...');
    // 2. Mathematically scramble the password using bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainTextPassword, salt);

    // 3. Inject the secure admin account into the database
    db.get("SELECT * FROM users WHERE email = ?", [adminEmail], (err, row) => {
      if (row) {
        // If the email already exists, just upgrade their password and make them an Admin
        db.run(
          "UPDATE users SET password = ?, role = 'admin', isApproved = 1 WHERE email = ?", 
          [hashedPassword, adminEmail]
        );
        console.log(`\n✅ SUCCESS! Updated existing account.`);
        console.log(`Email: ${adminEmail} | Password: ${plainTextPassword}`);
      } else {
        // If the email does not exist, create a brand new Admin account
        db.run(
          "INSERT INTO users (name, email, password, role, isApproved) VALUES ('Master Admin', ?, ?, 'admin', 1)", 
          [adminEmail, hashedPassword]
        );
        console.log(`\n✅ SUCCESS! Created brand new Admin account.`);
        console.log(`Email: ${adminEmail} | Password: ${plainTextPassword}`);
      }
    });
  } catch (error) {
    console.error('Error creating admin:', error);
  }
}

forceAdminAccount();