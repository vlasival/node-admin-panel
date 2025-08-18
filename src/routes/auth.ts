import { Router } from 'express';
import type { Request, Response } from 'express';
import { User } from '../models/user.model.js';
import { redirectIfAuthenticated } from '../middleware/ensureAdmin.js';
import '../types/session.js';

const router = Router();

// Login page
router.get('/login', redirectIfAuthenticated, (req: Request, res: Response) => {
  const error = req.query.error as string || '';
  res.render('auth/login', { 
    title: 'Login',
    error,
    csrfToken: req.csrfToken()
  });
});

// Login POST
router.post('/login', redirectIfAuthenticated, async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.redirect('/auth/login?error=Please fill in all fields');
  }

  try {
    const user = await User.findOne({ 
      where: { username: username.trim() },
      attributes: ['id', 'username', 'password', 'first_name', 'last_name', 'is_admin']
    });
    
    if (!user) {
      return res.redirect('/auth/login?error=Invalid username or password');
    }

    if (!(user as any).password) {
      return res.redirect('/auth/login?error=Invalid username or password');
    }

    const isValidPassword = await user.validatePassword(password);
    
    if (!isValidPassword) {
      return res.redirect('/auth/login?error=Invalid username or password');
    }

    // Set session
    req.session.userId = (user as any).id;
    req.session.username = (user as any).username;
    req.session.isAdmin = (user as any).is_admin;

    res.redirect('/users');
  } catch (error) {
    console.error('❌ Login error:', error);
    res.redirect('/auth/login?error=An error occurred during login');
  }
});

// Logout
router.post('/logout', (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('❌ Session destruction error:', err);
    }
    res.redirect('/auth/login');
  });
});

export default router;
