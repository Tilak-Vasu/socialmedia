import type { Comment as CommentType } from '../../types';

interface CommentProps {
  comment: CommentType;
}

export const Comment = ({ comment }: CommentProps) => {
  return (
    <div style={{ marginBottom: '8px' }}>
      <strong>{comment.author_username}</strong> {comment.text}
    </div>
  );
};