import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

export const ALLOWED_ROLES = ['farmer', 'student', 'company']

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters long'],
      select: false,
    },
    role: {
      type: String,
      enum: {
        values: ALLOWED_ROLES,
        message: 'Role must be farmer, student, or company',
      },
      default: 'farmer',
    },
  },
  {
    timestamps: true,
    collection: 'users',
  }
)

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

userSchema.set('toJSON', {
  transform(_doc, ret) {
    delete ret.password
    delete ret.__v
    return ret
  },
})

const User = mongoose.model('User', userSchema)

export default User

