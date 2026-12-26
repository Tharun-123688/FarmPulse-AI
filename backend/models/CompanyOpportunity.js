import mongoose from 'mongoose'

export const OPPORTUNITY_TYPES = ['internship', 'full_time', 'apprenticeship']

export const COMPANY_INDUSTRIES = [
  'agritech-ai',
  'supply-chain',
  'dairy-iot',
  'agri-inputs',
  'irrigation-tech',
  'agribusiness',
]

const companyOpportunitySchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      minlength: [2, 'Company name must be at least 2 characters long'],
      maxlength: [100, 'Company name cannot exceed 100 characters'],
    },
    title: {
      type: String,
      required: [true, 'Opportunity title is required'],
      trim: true,
      minlength: [4, 'Opportunity title must be at least 4 characters long'],
      maxlength: [120, 'Opportunity title cannot exceed 120 characters'],
    },
    opportunityType: {
      type: String,
      required: [true, 'Opportunity type is required'],
      enum: {
        values: OPPORTUNITY_TYPES,
        message: 'Opportunity type must be internship, full_time, or apprenticeship',
      },
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      enum: {
        values: COMPANY_INDUSTRIES,
        message: 'Invalid company industry selected',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      minlength: [2, 'Location must be at least 2 characters long'],
      maxlength: [100, 'Location cannot exceed 100 characters'],
    },
    techStack: {
      type: [String],
      required: [true, 'At least one skill or technology is required'],
      validate: {
        validator(arr) {
          return (
            Array.isArray(arr) &&
            arr.length >= 1 &&
            arr.length <= 10 &&
            arr.every((item) => typeof item === 'string' && item.trim().length >= 1 && item.trim().length <= 35)
          )
        },
        message: 'Provide between 1 and 10 skills/technologies (max 35 characters each).',
      },
    },
    applyUrl: {
      type: String,
      required: [true, 'Official application URL is required'],
      trim: true,
      maxlength: [300, 'Application URL cannot exceed 300 characters'],
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    postedByName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
  },
  {
    timestamps: true,
    collection: 'company_opportunities',
  }
)

companyOpportunitySchema.set('toJSON', {
  transform(_doc, ret) {
    ret.id = ret._id.toString()
    ret.postedById = ret.postedBy ? ret.postedBy.toString() : null
    delete ret._id
    delete ret.__v
    delete ret.postedBy
    return ret
  },
})

const CompanyOpportunity = mongoose.model('CompanyOpportunity', companyOpportunitySchema)

export default CompanyOpportunity
