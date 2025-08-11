// src/features/posts/PostCard.tsx

import React, { useState, useRef, useEffect } from 'react';
import type { Post } from '../../types';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { FiHeart, FiMessageCircle, FiMoreHorizontal } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import defaultAvatar from '../../assets/default-avatar.png';
import { likePost, addCommentToPost, deletePost } from '../../api/postsApi';
import { EditPostModal } from './EditPostModal';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
  onPostUpdate: (updatedPost: Post) => void;
  onPostDelete: (postId: number) => void;
}

export const PostCard = ({ post, onPostUpdate, onPostDelete }: PostCardProps) => {
  const { user: loggedInUser, isAuthenticated } = useAuth();

  const [isLiked, setIsLiked] = useState(post.is_liked_by_user);
  const [likeCount, setLikeCount] = useState(post.likes_count);
  const [comments, setComments] = useState(post.comments || []);
  const [newComment, setNewComment] = useState('');
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const [isCommentInputVisible, setIsCommentInputVisible] = useState(false);
  const optionsRef = useRef<HTMLDivElement>(null);

  if (!post || !post.author) return null;

  const { author, media_file, description } = post;
  const isOwner = loggedInUser?.username === author.username;

  // --- Event Handlers ---
  const handleLike = async () => {
    if (!isAuthenticated) return alert("Please log in to like posts.");
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    try {
      await likePost(post.id);
    } catch (error) {
      console.error("Failed to like post:", error);
      setIsLiked(isLiked);
      setLikeCount(likeCount);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !isAuthenticated) return;
    try {
      const response = await addCommentToPost(post.id, newComment);
      setComments(prev => [...prev, response.data]);
      setNewComment('');
      setShowAllComments(true);
      setIsCommentInputVisible(false);
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  const handleEdit = () => {
    setIsEditModalOpen(true);
    setIsOptionsOpen(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(post.id);
        onPostDelete(post.id);
      } catch (error) {
        console.error('Failed to delete post:', error);
        alert('Could not delete post.');
      }
    }
    setIsOptionsOpen(false);
  };

  const handleToggleComments = () => setShowAllComments(!showAllComments);
  const openCommentInput = () => setIsCommentInputVisible(true);
  const displayedComments = showAllComments ? comments : comments.slice(0, 2);

  const commentInputOverrideStyle: React.CSSProperties = {
    padding: '0',
    border: 'none',
    backgroundColor: 'transparent',
    fontSize: '14px',
    marginBottom: '0',
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (optionsRef.current && !optionsRef.current.contains(event.target as Node)) {
        setIsOptionsOpen(false);
      }
    };
    if (isOptionsOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOptionsOpen]);

  return (
    <>
      <Card className={styles.postCard}>
        <div className={styles.header}>
          <div className={styles.authorInfo}>
            <img src={author.profile?.profile_picture || defaultAvatar} alt={author.username} className={styles.avatar} />
            <strong>{author.username}</strong>
          </div>
          {isOwner && (
            <div ref={optionsRef} className={styles.optionsContainer}>
              <button onClick={() => setIsOptionsOpen(!isOptionsOpen)} className={styles.optionsButton}>
                <FiMoreHorizontal size={20} />
              </button>
              {isOptionsOpen && (
                <div className={styles.optionsMenu}>
                  <button onClick={handleEdit} className={`${styles.menuButton} ${styles.editButton}`}>Edit</button>
                  <button onClick={handleDelete} className={`${styles.menuButton} ${styles.deleteButton}`}>Delete</button>
                </div>
              )}
            </div>
          )}
        </div>

        {media_file ? (
          <img onDoubleClick={handleLike} src={media_file} alt={`Post by ${author.username}`} className={styles.media} />
        ) : (
          <div className={styles.descriptionOnly}>{description}</div>
        )}

        <div className={styles.actions}>
          <button onClick={handleLike} className={styles.actionButton}>
            <FiHeart size={24} color={isLiked ? 'red' : 'black'} fill={isLiked ? 'red' : 'none'} />
          </button>
          <button onClick={openCommentInput} className={styles.actionButton}>
            <FiMessageCircle size={24} />
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.mainContent}>
            <strong>{likeCount} likes</strong>
            {media_file && description && <p><strong>{author.username}</strong> {description}</p>}
            
            <div className={styles.commentsSection}>
              {displayedComments.map(comment => (
                <div key={comment.id} className={styles.comment}>
                  <strong>{comment.author.username}</strong> {comment.text}
                </div>
              ))}
            </div>

            {comments.length > 2 && (
              <p onClick={handleToggleComments} className={styles.toggleComments}>
                {showAllComments ? 'Hide comments' : `View all ${comments.length} comments`}
              </p>
            )}
          </div>

          {isAuthenticated && (
            <div className={styles.commentBox}>
              {isCommentInputVisible ? (
                <form onSubmit={handleCommentSubmit} className={styles.commentForm}>
                  <Input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    style={commentInputOverrideStyle}
                  />
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className={styles.postButton}
                  >
                    Post
                  </button>
                </form>
              ) : (
                <div className={styles.commentPrompt} onClick={openCommentInput}>
                  Add a comment...
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      {isOwner && (
        <EditPostModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          post={post}
          onUpdate={onPostUpdate}
        />
      )}
    </>
  );
};