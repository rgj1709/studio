'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  // Mock authentication logic
  const email = formData.get('email');
  const password = formData.get('password');

  // In a real app, you would validate email and password against a database.
  if (email && password) {
    cookies().set('auth_token', 'mock_user_token_for_demo', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });
    cookies().set('user_email', email as string, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24,
      path: '/',
    });
    redirect('/dashboard');
  } else {
    // Handle error case
    redirect('/login?error=Invalid%20credentials');
  }
}

export async function register(formData: FormData) {
    const email = formData.get('email');
    const password = formData.get('password');

    // In a real app, you would create a new user in the database.
    if (email && password) {
        // Automatically log in the user after registration
        cookies().set('auth_token', 'mock_user_token_for_demo', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24, // 1 day
            path: '/',
        });
        cookies().set('user_email', email as string, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24,
            path: '/',
        });
        redirect('/dashboard');
    } else {
        redirect('/register?error=Invalid%20information');
    }
}


export async function logout() {
  cookies().delete('auth_token')
  cookies().delete('user_email')
  redirect('/login')
}
