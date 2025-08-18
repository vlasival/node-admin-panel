import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import session from 'express-session';
import helmet from 'helmet';
import csrf from 'csurf';
import path from 'path';
import { fileURLToPath } from 'url';
import { sequelize, assertDbConnection } from './db/sequelize.js';
import { User } from './models/user.model.js';
import authRoutes from './routes/auth.js';
import usersRoutes from './routes/users.js';
import './types/session.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Add static files support
app.use(express.static(path.join(__dirname, '..', 'public')));

// Body parsing middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'lax'
  }
}));

// helmet protection middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CSRF protection
const csrfProtection = csrf();
app.use(csrfProtection);

// Make user info available to templates
app.use((req, res, next) => {
  res.locals.user = req.session.userId ? {
    id: req.session.userId,
    username: req.session.username,
    isAdmin: req.session.isAdmin
  } : null;
  next();
});

// Routes
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);

// Root redirect
app.get('/', (req, res) => {
  if (req.session.userId) {
    res.redirect('/users');
  } else {
    res.redirect('/auth/login');
  }
});

// Error handling middleware
app.use((req, res) => {
  res.status(404).render('error', { 
    title: '404 - Page Not Found',
    message: 'The page you are looking for does not exist.' 
  });
});

// CSRF error handling
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (error.code === 'EBADCSRFTOKEN') {
    console.error('CSRF Token error:', error);
    return res.status(403).render('error', {
      title: '403 - Forbidden',
      message: 'Invalid CSRF token. Please refresh the page and try again.'
    });
  }
  next(error);
});

// Other error handling
app.use((error: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', error);
  res.status(500).render('error', { 
    title: '500 - Internal Server Error',
    message: 'An internal server error occurred.' 
  });
});

// Database initialization and server startup
async function startServer() {
  try {
    await assertDbConnection();
    
    // Sync database (create tables if they don't exist)
    await sequelize.sync();
    console.log('✅ Database synchronized');

    // Create default admin user if doesn't exist
    let adminName = 'admin';
    let adminPassword = 'admin123';
    await createDefaultAdmin(adminName, adminPassword);

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`👨‍💻 Default admin credentials: ${adminName} / ${adminPassword}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

async function createDefaultAdmin(name: string = 'admin', password: string = 'admin123') {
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

startServer();
