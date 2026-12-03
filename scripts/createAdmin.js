require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const User = require('../model/User');
const ROLES_LIST = require('../config/roles_list');

const createAdmin = async () => {
    try {
        const { ADMIN_USERNAME, ADMIN_PASSWORD, MONGO_URI } = process.env;

        if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !MONGO_URI) {
            throw new Error('Missing required environment variables');
        }

        await mongoose.connect(MONGO_URI);

        // Check if admin already exists
        const existingAdmin = await User.findOne({
            username: ADMIN_USERNAME
        });

        if (existingAdmin) {
            if (existingUser.roles?.Admin === ROLES_LIST.Admin) {
                console.log('Admin already exists. No changes made.');
                return;
            }

            throw new Error(
                'This username already belongs to a non-admin account. Choose another username.'
            );
        }

        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        await User.create({
            username: ADMIN_USERNAME,
            password: hashedPassword,
            roles: {
                User: ROLES_LIST.User,
                Admin: ROLES_LIST.Admin
            }
        });

        console.log(`Admin account "${ADMIN_USERNAME}" created successfully.`);

    } catch (err) {
        console.error('Admin initialization failed:', err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
