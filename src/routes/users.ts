import { Router } from 'express';
import type { Request, Response } from 'express';
import { Op } from 'sequelize';
import { User } from '../models/user.model.js';
import type { UserCreationAttributes } from '../models/user.model.js';
import { ensureAdmin } from '../middleware/ensureAdmin.js';
import '../types/session.js';

const router = Router();

// All routes require admin authentication
router.use(ensureAdmin);

// Allowed sort fields (whitelist for security)
const ALLOWED_SORT_FIELDS = ['username', 'first_name', 'birthdate', 'createdAt'];

// Users list with pagination and sorting
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const sortBy = (req.query.sortBy as string) || 'username';
    const sortOrder = (req.query.sortOrder as string) === 'desc' ? 'DESC' : 'ASC';
    const search = (req.query.search as string) || '';

    // Validate sort field
    const sortField = ALLOWED_SORT_FIELDS.includes(sortBy) ? sortBy : 'username';

    const offset = (page - 1) * limit;

    // Build where clause for search
    const whereClause = search ? {
      [Op.or]: [
        { username: { [Op.iLike]: `%${search}%` } },
        { first_name: { [Op.iLike]: `%${search}%` } },
        { last_name: { [Op.iLike]: `%${search}%` } }
      ]
    } : {};

    const { count, rows } = await User.findAndCountAll({
      where: whereClause,
      order: [[sortField, sortOrder]],
      limit,
      offset,
      attributes: { exclude: ['password'] }
    });

    const totalPages = Math.ceil(count / limit);

    res.render('users/list', {
      title: 'Users Management',
      users: rows,
      currentPage: page,
      totalPages,
      totalUsers: count,
      limit,
      sortBy: sortField,
      sortOrder: sortOrder.toLowerCase(),
      search,
      csrfToken: req.csrfToken()
    });
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    res.status(500).render('error', { message: 'Error fetching users' });
  }
});

// User detail view
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id || '0');
    
    if (!userId || isNaN(userId)) {
      return res.status(404).render('error', { message: 'Invalid user ID' });
    }
    
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).render('error', { message: 'User not found' });
    }

    res.render('users/detail', {
      title: `User: ${(user as any).username}`,
      detailUser: user,
      csrfToken: req.csrfToken()
    });
  } catch (error) {
    console.error('❌ Error fetching user:', error);
    res.status(500).render('error', { message: 'Error fetching user details' });
  }
});

// New user form
router.get('/new/create', (req: Request, res: Response) => {
  res.render('users/form', {
    title: 'Create New User',
    formUser: null,
    isEdit: false,
    error: req.query.error as string || '',
    csrfToken: req.csrfToken()
  });
});

// Create user POST
router.post('/new/create', async (req: Request, res: Response) => {
  const { username, password, first_name, last_name, gender, birthdate, is_admin } = req.body;

  if (!username || !password || !first_name || !last_name || !gender || !birthdate) {
    return res.redirect('/users/new/create?error=Please fill in all required fields');
  }

  try {
    const userData: UserCreationAttributes = {
      username,
      password,
      first_name,
      last_name,
      gender,
      birthdate: new Date(birthdate),
      is_admin: is_admin === 'on'
    };

    await User.create(userData);
    res.redirect('/users?success=User created successfully');
  } catch (error: any) {
    console.error('❌ Error creating user:', error);
    let errorMessage = 'Error creating user';
    
    if (error.name === 'SequelizeUniqueConstraintError') {
      errorMessage = 'Username already exists';
    } else if (error.name === 'SequelizeValidationError') {
      errorMessage = error.errors.map((e: any) => e.message).join(', ');
    }
    
    res.redirect(`/users/new/create?error=${encodeURIComponent(errorMessage)}`);
  }
});

// Edit user form
router.get('/:id/edit', async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id || '0');
    
    if (!userId || isNaN(userId)) {
      return res.status(404).render('error', { message: 'Invalid user ID' });
    }
    
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).render('error', { message: 'User not found' });
    }

    res.render('users/form', {
      title: `Edit User: ${(user as any).username}`,
      formUser: user,
      isEdit: true,
      error: req.query.error as string || '',
      csrfToken: req.csrfToken()
    });
  } catch (error) {
    console.error('❌ Error fetching user for edit:', error);
    res.status(500).render('error', { message: 'Error fetching user details' });
  }
});

// Update user POST
router.post('/:id/edit', async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id || '0');
  
  if (!userId || isNaN(userId)) {
    return res.status(404).render('error', { message: 'Invalid user ID' });
  }
  
  const { username, password, first_name, last_name, gender, birthdate, is_admin } = req.body;

  if (!username || !first_name || !last_name || !gender || !birthdate) {
    return res.redirect(`/users/${userId}/edit?error=Please fill in all required fields`);
  }

  try {
    const user = await User.findByPk(userId);
    
    if (!user) {
      return res.status(404).render('error', { message: 'User not found' });
    }

    const updateData: any = {
      username,
      first_name,
      last_name,
      gender,
      birthdate: new Date(birthdate),
      is_admin: is_admin === 'on'
    };

    // Only update password if provided
    if (password && password.trim() !== '') {
      updateData.password = password;
    }

    await user.update(updateData);
    res.redirect(`/users/${userId}?success=User updated successfully`);
  } catch (error: any) {
    console.error('❌ Error updating user:', error);
    let errorMessage = 'Error updating user';
    
    if (error.name === 'SequelizeUniqueConstraintError') {
      errorMessage = 'Username already exists';
    } else if (error.name === 'SequelizeValidationError') {
      errorMessage = error.errors.map((e: any) => e.message).join(', ');
    }
    
    res.redirect(`/users/${userId}/edit?error=${encodeURIComponent(errorMessage)}`);
  }
});

// Delete user POST
router.post('/:id/delete', async (req: Request, res: Response) => {
  try {
    const userId = parseInt(req.params.id || '0');
    
    if (!userId || isNaN(userId)) {
      return res.status(404).render('error', { message: 'Invalid user ID' });
    }
    
    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).render('error', { message: 'User not found' });
    }

    // Prevent deleting admin users
    if ((user as any).is_admin) {
      return res.redirect('/users?error=Cannot delete admin users');
    }

    await user.destroy();
    res.redirect('/users?success=User deleted successfully');
  } catch (error) {
    console.error('❌ Error deleting user:', error);
    res.redirect('/users?error=Error deleting user');
  }
});

export default router;
