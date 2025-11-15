import { useState } from 'react';
import type { Node } from '../App.tsx';
import ReplyForm from './ReplyForm.tsx'; 

interface NodeProps {
  node: Node;
  onReply: (parentId: string, operator: string, operand: number) => void;
  isLoggedIn: boolean;
}

export default function CalculationNode({ node, onReply, isLoggedIn }: NodeProps) {
  const [showReply, setShowReply] = useState(false);

  const getCalculationText = () => {
    if (node.parent === null) {
      return <span>Started with:</span>;
    }
    return (
      <span>
        {node.operator} {node.operand} =
      </span>
    );
  };

  return (
    <div className="node">
      <div className="node-header">
        <strong>{node.author?.username || 'Unknown User'}</strong> posted on{' '}
        {new Date(node.createdAt).toLocaleString()}
      </div>
      <div className="node-body">
        {getCalculationText()} <span className="result">{node.value}</span>
      </div>

      {isLoggedIn && (
        <button onClick={() => setShowReply(!showReply)}>
          {showReply ? 'Cancel' : 'Reply'}
        </button>
      )}

      {showReply && (
        <ReplyForm
          parentId={node._id}
          onSubmit={onReply}
          onCancel={() => setShowReply(false)}
        />
      )}

      {/* --- THE RECURSION --- */}
      {/* If this node has children, render them */}
      {node.children && node.children.length > 0 && (
        <div className="node-children">
          {node.children.map((childNode) => (
            <CalculationNode
              key={childNode._id}
              node={childNode}
              onReply={onReply}
              isLoggedIn={isLoggedIn}
            />
          ))}
        </div>
      )}
    </div>
  );
}