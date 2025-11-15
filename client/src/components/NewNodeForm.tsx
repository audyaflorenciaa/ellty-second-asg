import { useState } from 'react';

interface NewNodeFormProps {
  onSubmit: (value: number) => void;
}

export default function NewNodeForm({ onSubmit }: NewNodeFormProps) {
  const [value, setValue] = useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(Number(value));
        setValue('');
      }}
      style={{ marginBottom: '20px' }}
    >
      <h3>Start a New Discussion</h3>
      <input
        type="number"
        placeholder="Enter a starting number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
      />
      <button type="submit">Post</button>
    </form>
  );
}