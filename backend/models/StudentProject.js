import mongoose from 'mongoose'

export const PROJECT_CATEGORIES = [
  'crop-disease-ai',
  'smart-irrigation',
  'soil-analytics',
  'market-supply-chain',
  'climate-resilience',
  'sustainable-farming',
]

export const PROJECT_STATUSES = ['idea', 'in_progress', 'prototype', 'completed']

const studentProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      minlength: [4, 'Project title must be at least 4 characters long'],
      maxlength: [120, 'Project title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      minlength: [20, 'Project description must be at least 20 characters long'],
      maxlength: [2000, 'Project description cannot exceed 2000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Project category is required'],
      enum: {
        values: PROJECT_CATEGORIES,
        message: 'Invalid project category selected',
      },
    },
    techStack: {
      type: [String],
      required: [true, 'At least one technology is required'],
      validate: {
        validator(arr) {
          return (
            Array.isArray(arr) &&
            arr.length >= 1 &&
            arr.length <= 10 &&
            arr.every((item) => typeof item === 'string' && item.trim().length >= 1 && item.trim().length <= 30)
          )
        },
        message: 'Provide between 1 and 10 technology tags (max 30 characters each).',
      },
    },
    status: {
      type: String,
      enum: {
        values: PROJECT_STATUSES,
        message: 'Invalid project status',
      },
      default: 'idea',
    },
    repoUrl: {
      type: String,
      trim: true,
      default: '',
      maxlength: [300, 'Repository URL cannot exceed 300 characters'],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    authorName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    authorRole: {
      type: String,
      enum: ['student'],
      default: 'student',
    },
  },
  {
    timestamps: true,
    collection: 'student_projects',
  }
)

studentProjectSchema.set('toJSON', {
  transform(_doc, ret) {
    ret.id = ret._id.toString()
    ret.authorId = ret.author ? ret.author.toString() : null
    delete ret._id
    delete ret.__v
    delete ret.author
    return ret
  },
})

const StudentProject = mongoose.model('StudentProject', studentProjectSchema)

export default StudentProject
