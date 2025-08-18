import { User } from '../models/user.model.js';

// Creates a default admin user if one doesn't exist
export async function createDefaultAdmin(name: string = 'admin', password: string = 'admin123') {
  try {
    const adminExists = await User.findOne({ where: { username: name } });

    if (!adminExists) {
      console.log('Creating default admin user...');
      await User.create({
        username: name,
        password: password,
        first_name: 'Admin',
        last_name: 'User',
        gender: 'M',
        birthdate: new Date('1990-01-01'),
        is_admin: true
      });
      console.log('✅ Default admin user created');
    } else {
      console.log('✅ Admin user already exists');
    }
  } catch (error) {
    console.error('❌ Error creating default admin:', error);
  }
}
