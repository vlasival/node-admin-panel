import { DataTypes, Model } from 'sequelize';
import type { Optional } from 'sequelize';
import { sequelize } from '../db/sequelize.js';
import bcrypt from 'bcrypt';

// User data structure
interface UserAttributes {
  id: number;
  username: string;
  password: string;
  first_name: string;
  last_name: string;
  gender: 'M' | 'F';
  birthdate: Date;
  is_admin: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// For creating new users (ID auto-generated)
interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

// Main User model class
class User extends Model<UserAttributes, UserCreationAttributes> {

  // Check if password matches stored hash
  public async validatePassword(password: string): Promise<boolean> {
    // Use type assertion to access the password field
    const storedPassword = (this as any).password;
    
    if (!password || !storedPassword) {
      return false;
    }
    
    try {
      return await bcrypt.compare(password, storedPassword);
    } catch (error) {
      console.error('❌ Password validation error:', error);
      return false;
    }
  }

  // Hash password with bcrypt
  public static async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }
}

// Database table definition
User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        len: [3, 50],
        notEmpty: true,
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        len: [6, 255],
        notEmpty: true,
      },
    },
    first_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [1, 100],
        notEmpty: true,
      },
    },
    last_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        len: [1, 100],
        notEmpty: true,
      },
    },
    gender: {
      type: DataTypes.ENUM('M', 'F'),
      allowNull: false,
      validate: {
        isIn: [['M', 'F']],
      },
    },
    birthdate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: true,
        isBefore: new Date().toISOString().split('T')[0]!, // Must be before today
      },
    },
    is_admin: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: 'users',
    modelName: 'User',
    timestamps: true,
    hooks: {
      // Hash password before saving new user
      beforeCreate: async (user: User) => {
        const password = (user as any).password;
        if (password) {
          (user as any).password = await User.hashPassword(password);
        }
      },
      // Hash password before updating user
      beforeUpdate: async (user: User) => {
        const changedFields = user.changed();
        if (changedFields && Array.isArray(changedFields) && changedFields.includes('password')) {
          const password = (user as any).password;
          (user as any).password = await User.hashPassword(password);
        }
      },
    },
  }
);

export { User };
export type { UserAttributes, UserCreationAttributes };
