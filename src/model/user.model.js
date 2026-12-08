import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      tolowercase: true,
      trim: true
    },
    profilePicture: {
      type: String,
      required: false
    }
  },
  { timestamps: true }
)

const User = mongoose.model('User', userSchema)

export default User
