import type { Post } from '../../types';
import { Card } from '../../components/ui/Card';
import { FiHeart, FiMessageCircle, FiMoreHorizontal } from 'react-icons/fi';
// Make sure this path is correct based on your folder structure
import defaultAvatar from '../../assets/default-avatar.png'; 

interface PostCardProps {
  post: Post;
}

export const PostCard = ({ post }: PostCardProps) => {
  // If the post data is not fully loaded yet, we can render a placeholder or nothing.
  // This is a simple but effective way to prevent the crash.
  if (!post || !post.author) {
    return null; // Or return a loading skeleton component
  }
  
  // Destructure after we've confirmed `post.author` exists.
  const { author, media_file, description, likes_count, comments } = post;

  // --- SAFE DEFAULTS ---
  // Provide default values in case nested properties are missing.
  const authorUsername = author.username || '...';
  const authorProfilePicture = author.profile?.profile_picture || defaultAvatar;

  return (
    <Card style={{ maxWidth: '600px', margin: '20px auto', padding: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* --- KEY CHANGE: Use the safe fallback variable --- */}
          <img
            src={authorProfilePicture}
            alt={authorUsername}
            style={{ width: '32px', height: '32px', borderRadius: '50%' }}
          />
          <strong>{authorUsername}</strong>

        </div>
        <FiMoreHorizontal />
      </div>

      {media_file ? (
        <img src={media_file} alt={`Post by ${authorUsername}`} style={{ width: '100%' }} />
      ) : (
        <div style={{ padding: '20px', fontSize: '1.2rem' }}>{description}</div>
      )}

      <div style={{ padding: '8px 16px', display: 'flex', gap: '16px' }}>
        <FiHeart size={24} />
        <FiMessageCircle size={24} />
      </div>

      <div style={{ padding: '0 16px 16px' }}>
        <strong>{likes_count || 0} likes</strong>
        {media_file && description && (
          <p><strong>{authorUsername}</strong> {description}</p>
        )}
        <p style={{ color: '#8e8e8e' }}>View all {comments?.length || 0} comments</p>
      </div>
    </Card>
  );
};