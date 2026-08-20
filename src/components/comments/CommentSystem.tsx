import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Reply, MoreHorizontal, Flag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Comment, User } from '../../types';
import authService from '../../services/auth';
import apiService from '../../services/api';
import toast from 'react-hot-toast';

interface CommentSystemProps {
  targetType: 'track' | 'event' | 'post';
  targetId: string;
  allowComments?: boolean;
}

const CommentSystem: React.FC<CommentSystemProps> = ({ 
  targetType, 
  targetId, 
  allowComments = true 
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    loadComments();
  }, [targetType, targetId]);

  const loadComments = async () => {
    setIsLoading(true);
    try {
      const response = await apiService.getComments(targetType, targetId);
      if (response.success) {
        setComments(response.data as Comment[]);
      }
    } catch (error) {
      console.error('Error loading comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim() || !currentUser) {
      if (!currentUser) {
        toast.error('Debes iniciar sesión para comentar');
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const commentData = {
        content: newComment,
        targetType,
        targetId,
        parentId: replyingTo,
      };

      const response = await apiService.createComment(commentData);
      if (response.success) {
        const newCommentData = response.data as Comment;
        
        if (replyingTo) {
          // Add as reply
          setComments(prev => 
            prev.map(comment => 
              comment.id === replyingTo
                ? {
                    ...comment,
                    replies: [...(comment.replies || []), newCommentData]
                  }
                : comment
            )
          );
        } else {
          // Add as new comment
          setComments(prev => [newCommentData, ...prev]);
        }

        setNewComment('');
        setReplyingTo(null);
        toast.success('Comentario publicado');
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
      toast.error('Error al publicar comentario');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLikeComment = async (commentId: string) => {
    if (!currentUser) {
      toast.error('Debes iniciar sesión para dar like');
      return;
    }

    try {
      const response = await apiService.likeComment(commentId);
      if (response.success) {
        setComments(prev =>
          prev.map(comment => {
            if (comment.id === commentId) {
              return {
                ...comment,
                likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
                isLiked: !comment.isLiked,
              };
            }
            
            // Check replies
            if (comment.replies) {
              return {
                ...comment,
                replies: comment.replies.map(reply =>
                  reply.id === commentId
                    ? {
                        ...reply,
                        likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1,
                        isLiked: !reply.isLiked,
                      }
                    : reply
                ),
              };
            }
            
            return comment;
          })
        );
      }
    } catch (error) {
      console.error('Error liking comment:', error);
      toast.error('Error al dar like');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!currentUser) return;

    try {
      const response = await apiService.deleteComment(commentId);
      if (response.success) {
        setComments(prev =>
          prev.filter(comment => {
            if (comment.id === commentId) return false;
            
            if (comment.replies) {
              comment.replies = comment.replies.filter(reply => reply.id !== commentId);
            }
            
            return true;
          })
        );
        toast.success('Comentario eliminado');
      }
    } catch (error) {
      console.error('Error deleting comment:', error);
      toast.error('Error al eliminar comentario');
    }
  };

  const formatCommentTime = (timestamp: string) => {
    const now = new Date();
    const commentTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - commentTime.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'ahora';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    return `${Math.floor(diffInMinutes / 1440)}d`;
  };

  const CommentItem: React.FC<{ comment: Comment; isReply?: boolean }> = ({ 
    comment, 
    isReply = false 
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${isReply ? 'ml-8 border-l-2 border-asphalt pl-4' : ''}`}
    >
      <div className="flex space-x-3">
        <img
          src={comment.author.avatar || `https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100`}
          alt={comment.author.displayName}
          className="w-8 h-8 rounded-full object-cover"
        />
        
        <div className="flex-1">
          <div className="bg-asphalt rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <span className="font-medium text-white text-sm">
                {comment.author.displayName}
              </span>
              {comment.author.verified && (
                <div className="w-4 h-4 bg-oxblood rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
              <span className="text-gray-400 text-xs">
                {formatCommentTime(comment.createdAt)}
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {comment.content}
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-2">
            <button
              onClick={() => handleLikeComment(comment.id)}
              className={`flex items-center space-x-1 text-xs transition-colors duration-300 ${
                comment.isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${comment.isLiked ? 'fill-current' : ''}`} />
              <span>{comment.likes}</span>
            </button>
            
            {!isReply && (
              <button
                onClick={() => setReplyingTo(comment.id)}
                className="flex items-center space-x-1 text-xs text-gray-400 hover:text-white transition-colors duration-300"
              >
                <Reply className="w-4 h-4" />
                <span>Responder</span>
              </button>
            )}
            
            {currentUser?.id === comment.authorId && (
              <button
                onClick={() => handleDeleteComment(comment.id)}
                className="flex items-center space-x-1 text-xs text-gray-400 hover:text-red-500 transition-colors duration-300"
              >
                <Trash2 className="w-4 h-4" />
                <span>Eliminar</span>
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-4 space-y-3">
          {comment.replies.map(reply => (
            <CommentItem key={reply.id} comment={reply} isReply />
          ))}
        </div>
      )}
    </motion.div>
  );

  if (!allowComments) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-serif font-bold text-xl text-white">
          Comentarios ({comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      {currentUser ? (
        <form onSubmit={handleSubmitComment} className="space-y-4">
          {replyingTo && (
            <div className="flex items-center justify-between bg-asphalt rounded-lg p-3">
              <span className="text-gray-300 text-sm">
                Respondiendo a comentario...
              </span>
              <button
                type="button"
                onClick={() => setReplyingTo(null)}
                className="text-gray-400 hover:text-white transition-colors duration-300"
              >
                ✕
              </button>
            </div>
          )}
          
          <div className="flex space-x-3">
            <img
              src={currentUser.avatar || `https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100`}
              alt={currentUser.displayName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Escribe un comentario..."
                rows={3}
                className="w-full bg-asphalt border border-street-gray rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-oxblood focus:outline-none transition-colors duration-300 resize-none"
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={!newComment.trim() || isSubmitting}
                  className="bg-oxblood hover:bg-grunge-red disabled:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300 flex items-center space-x-2"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" />
                      <span>{replyingTo ? 'Responder' : 'Comentar'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-asphalt rounded-lg p-6 text-center">
          <p className="text-gray-300 mb-4">
            Inicia sesión para participar en la conversación
          </p>
          <button className="bg-oxblood hover:bg-grunge-red text-white px-6 py-2 rounded-lg font-medium transition-colors duration-300">
            Iniciar Sesión
          </button>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-oxblood"></div>
          </div>
        ) : comments.length > 0 ? (
          <AnimatePresence>
            {comments.map(comment => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </AnimatePresence>
        ) : (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400">
              Sé el primero en comentar
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentSystem;