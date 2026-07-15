import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/User'

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, password } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      res.status(400).json({ error: 'User with this email already exists' })
      return
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
    })

    res.status(201).json({
      message: 'Citizen account registered successfully',
      userId: newUser._id,
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Registration failed' })
  }
}

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body

    const user: any = await User.findOne({ email })
    if (!user) {
      res.status(400).json({ error: 'Invalid email credentials' })
      return
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      res.status(400).json({ error: 'Incorrect password credentials' })
      return
    }

    const secret = process.env.JWT_SECRET || 'fallback_secret'
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      secret,
      { expiresIn: '1h' }
    )

    res.json({
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Login execution failed' })
  }
}
