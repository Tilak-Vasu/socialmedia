import type { Comment as CommentType } from '../../types';
import { Comment } from './Comment';

interface CommentListProps {
  comments: CommentType[];
}

export const CommentList = ({ comments }: CommentListProps) => {
  return (
    <div>
      {comments.map(comment => (
        <Comment key={comment.id} comment={comment} />
      ))}
    </div>
  );
};