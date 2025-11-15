import { Router, Response } from 'express';
import Node from '../models/node.model';
import authMiddleware, { AuthRequest } from '../middleware/auth.middleware';

const router = Router();

const getTree = async () => {
  const nodes = await Node.find({ parent: null }) 
    .populate({
      path: 'author',
      select: 'username', 
    })
    .populate({
      path: 'children',
      populate: {
        path: 'children', 
        populate: {
          path: 'author',
          select: 'username',
        },
      },
    })
    .populate({
      path: 'children',
      populate: {
        path: 'author',
        select: 'username',
      },
    })
    .sort({ createdAt: -1 }); 
  return nodes;
};

router.get('/', async (req, res) => {
  try {
    const tree = await getTree();
    res.json(tree);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

router.post('/root', authMiddleware, async (req: AuthRequest, res: Response) => {
  const { value } = req.body;
  
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (typeof value !== 'number') {
    return res.status(400).json({ message: 'Value must be a number' });
  }

  try {
    const newNode = new Node({
      value,
      operator: null, 
      operand: null,  
      author: req.user.id, 
      parent: null,
    });

    await newNode.save();
    
    const tree = await getTree();
    res.status(201).json(tree);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

router.post('/reply/:parentId', authMiddleware, async (req: AuthRequest, res: Response) => {
  const { parentId } = req.params;
  const { operator, operand } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  if (!['+', '-', '*', '/'].includes(operator)) {
    return res.status(400).json({ message: 'Invalid operator' });
  }
  if (typeof operand !== 'number') {
    return res.status(400).json({ message: 'Operand must be a number' });
  }

  try {
    const parentNode = await Node.findById(parentId);
    if (!parentNode) {
      return res.status(404).json({ message: 'Parent node not found' });
    }

    let newValue: number;
    const leftArgument = parentNode.value;

    if (operator === '+') newValue = leftArgument + operand;
    else if (operator === '-') newValue = leftArgument - operand;
    else if (operator === '*') newValue = leftArgument * operand;
    else {
      if (operand === 0) {
        return res.status(400).json({ message: 'Cannot divide by zero' });
      }
      newValue = leftArgument / operand;
    }

    const newNode = new Node({
      value: newValue,
      operator,
      operand,
      author: req.user.id,
      parent: parentNode._id as any, 
    });
    await newNode.save();

    parentNode.children.push(newNode._id as any);
    await parentNode.save();

    const tree = await getTree();
    res.status(201).json(tree);

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;