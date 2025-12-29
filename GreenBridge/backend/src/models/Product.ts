import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  nutritionalInfo?: string;
  shippingPolicy?: string;
  price: number;
  unit: string;
  category: string;
  farmer: mongoose.Types.ObjectId;
  farmName: string;
  images: string[];
  stock: number;
  isOrganic: boolean;
  isLocal: boolean;
  isSale: boolean;
  tags: string[];
  rating: number;
  reviewsCount: number;
  harvestedDate?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters']
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    nutritionalInfo: {
      type: String,
      maxlength: [1000, 'Nutritional info cannot exceed 1000 characters']
    },
    shippingPolicy: {
      type: String,
      maxlength: [1000, 'Shipping policy cannot exceed 1000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    unit: {
      type: String,
      required: [true, 'Unit is required'],
      enum: ['lb', 'kg', 'oz', 'ea', 'bunch', 'box', 'bag']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Vegetables', 'Fruits', 'Dairy & Eggs', 'Herbs', 'Grains', 'Meat', 'Other']
    },
    farmer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    farmName: {
      type: String,
      required: true
    },
    images: {
      type: [String],
      default: []
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    isOrganic: {
      type: Boolean,
      default: false
    },
    isLocal: {
      type: Boolean,
      default: true
    },
    isSale: {
      type: Boolean,
      default: false
    },
    tags: {
      type: [String],
      default: []
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviewsCount: {
      type: Number,
      default: 0
    },
    harvestedDate: Date,
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Index for search and filtering
ProductSchema.index({ name: 'text', description: 'text', category: 'text' });
ProductSchema.index({ farmer: 1, isActive: 1 });
ProductSchema.index({ category: 1, isActive: 1 });

export default mongoose.model<IProduct>('Product', ProductSchema);
