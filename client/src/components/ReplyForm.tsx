import { useState } from 'react';

interface ReplyFormProps {
  parentId: string;
  onSubmit: (parentId: string, operator: string, operand: number) => void;
  onCancel: () => void;
}

export default function ReplyForm({
  parentId,
  onSubmit,
  onCancel,
}: ReplyFormProps) {
  const [operator, setOperator] = useState('+');
  const [operand, setOperand] = useState('');

  return (
    <form
      className="reply-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(parentId, operator, Number(operand));
        onCancel(); // Close the form
      }}
    >
      <select value={operator} onChange={(e) => setOperator(e.target.value)}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>
      <input
        type="number"
        placeholder="Enter a number"
        value={operand}
        onChange={(e) => setOperand(e.target.value)}
        required
      />
      <button type="submit">Submit Reply</button>
    </form>
  );
}