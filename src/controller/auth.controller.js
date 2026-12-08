import { getAuth } from 'firebase-admin/auth'
import { app } from '../config/firebase.js'
import User from '../model/user.model.js'
import jwt from 'jsonwebtoken'

const login = async (req, res) => {
  try {
    const { token } = req.body
    if (!token) {
      return res.status(400).json({ message: 'Token is required' })
    }

    const decodeToken = await getAuth(app).verifyIdToken(token)

    const user = await User.findOneAndUpdate(
      { firebaseUid: decodeToken.uid },
      {
        $set: {
          name: decodeToken.name,
          email: decodeToken.email,
          profilePicture: decodeToken.picture
        },
        $setOnInsert: {
          firebaseUid: decodeToken.uid
        }
      },
      {
        upsert: true,
        returnDocument: 'after'
      }
    )
    const newToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    })

    res.cookie('token', newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    })

    res.status(200).json({ message: 'Login successful', user })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Internal server error', error: error.message })
  }
}

const logout = (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: 'true',
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    })
    res.status(200).json({ message: 'Logout successful' })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Internal server error', error: error.message })
  }
}

const getMe = async (req, res) => {
  try {
    const user = req.user
    res.status(200).json({ message: 'User retrieved successfully', user })
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Internal server error', error: error.message })
  }
}

export { login, logout, getMe }
