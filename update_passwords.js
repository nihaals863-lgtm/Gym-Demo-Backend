import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';

const updatePasswords = async () => {
    const usersToUpdate = [
        { email: 'superadmin@gmail.com', password: '123' },
        { email: 'admin@gmail.com', password: '12345' },
        { email: 'member@gmail.com', password: '123' },
        { email: 'personal@gmail.com', password: '123' },
        { email: 'housekeeping@gmail.com', password: '123' },
        { email: 'receptionist@gmail.com', password: '123' },
        { email: 'general@gmail.com', password: '123' },
    ];

    const dbConfig = {
        host: 'nozomi.proxy.rlwy.net',
        port: 16628,
        user: 'root',
        password: 'fNkvgeXqHEcRFBNpOAaMrzWjDphJacLK',
        database: 'railway',
    };

    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log('Connected to the database');

        for (const u of usersToUpdate) {
            const hashedPassword = await bcrypt.hash(u.password, 10);
            const [result] = await connection.execute(
                'UPDATE user SET password = ? WHERE email = ?',
                [hashedPassword, u.email]
            );
            console.log(`Updated ${result.affectedRows} user(s) with email: ${u.email}`);
        }

        await connection.end();
    } catch (error) {
        console.error('Error updating passwords:', error);
    }
};

updatePasswords();
