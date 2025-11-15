import mongoose, { Document, Schema } from 'mongoose';
import { IUser } from './user.model'; 

export interface ICalculationNode extends Document {
  value: number;
  operator: '+' | '-' | '*' | '/' | null; 
  operand: number | null; 
  author: mongoose.Types.ObjectId | IUser; 
  parent: mongoose.Types.ObjectId | ICalculationNode | null;
  children: (mongoose.Types.ObjectId | ICalculationNode)[];
  createdAt: Date;
}

const CalculationNodeSchema: Schema = new Schema(
  {
    value: { type: Number, required: true },
    operator: { type: String, enum: ['+', '-', '*', '/', null], default: null },
    operand: { type: Number, default: null },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    parent: { type: Schema.Types.ObjectId, ref: 'CalculationNode', default: null },
    children: [{ type: Schema.Types.ObjectId, ref: 'CalculationNode' }],
  },
  { timestamps: true }
);

CalculationNodeSchema.virtual('authorUsername', {
  ref: 'User',
  localField: 'author',
  foreignField: 'username',
  justOne: true,
});

export default mongoose.model<ICalculationNode>('CalculationNode', CalculationNodeSchema);