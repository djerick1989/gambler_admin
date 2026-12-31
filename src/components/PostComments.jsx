import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { postCommentService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { Loader2, Send } from 'lucide-react';
import UserAvatar from './UserAvatar';
import { confirmDialog } from '../utils/dialog';
import { timeAgo } from '../utils/timeAgo';

// Límite suave para que nadie pegue un texto enorme por accidente.
const MAX_COMMENT_LENGTH = 2000;
// Cuándo se muestra el contador de caracteres.
const COUNTER_FROM = 1800;
// Comentarios más largos que esto se recortan con "Ver más".
const CLAMP_LINES = 6;
const CLAMP_CHARS = 320;
// Altura máxima de la caja de texto antes de que aparezca la barra de desplazamiento.
const MAX_TEXTAREA_HEIGHT = 180;

// Limpia el texto antes de guardarlo: sin espacios sobrantes al final de cada línea,
// sin líneas en blanco de más y sin espacios al principio o al final.
const tidyComment = (text) => text
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const isLongComment = (text = '') =>
    text.length > CLAMP_CHARS || text.split('\n').length > CLAMP_LINES;

// En celulares y tabletas Enter debe hacer un salto de línea; se envía con el botón.
const isTouchDevice = () =>
    typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

// Caja de texto que crece con lo que se escribe, hasta MAX_TEXTAREA_HEIGHT.
const AutoGrowTextarea = React.forwardRef(({ value, style, ...props }, ref) => {
    const innerRef = useRef(null);

    const setRefs = (node) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
    };

    useLayoutEffect(() => {
        const el = innerRef.current;
        if (!el) return;
        el.style.height = 'auto';
        const next = Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT);
        el.style.height = `${next}px`;
        el.style.overflowY = el.scrollHeight > MAX_TEXTAREA_HEIGHT ? 'auto' : 'hidden';
    }, [value]);

    return (
        <textarea
            ref={setRefs}
            value={value}
            rows={1}
            style={{ resize: 'none', overflowY: 'hidden', ...style }}
            {...props}
        />
    );
});
AutoGrowTextarea.displayName = 'AutoGrowTextarea';

const PostComments = ({ postId, onCommentAdded, onCommentDeleted }) => {
    const { t, i18n } = useTranslation();
    const { user, isSubscribed } = useAuth();
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [newComment, setNewComment] = useState('');
    const [composerFocused, setComposerFocused] = useState(false);
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editValue, setEditValue] = useState('');
    const [savingEdit, setSavingEdit] = useState(false);
    const [expandedIds, setExpandedIds] = useState(() => new Set());
    const [pagination, setPagination] = useState({
        page: 1,
        pageSize: 5,
        totalRecords: 0,
        lastPage: 1
    });

    const isAdmin = user?.role === 1 || user?.role === 2;
    const touch = isTouchDevice();

    useEffect(() => {
        if (postId) {
            fetchComments(1, true);
        }
    }, [postId]);

    const fetchComments = async (page, reset = false) => {
        // El spinner de pantalla completa solo se ve en la primera carga (loading empieza en true).
        // Al recargar después de comentar, la lista se actualiza sin desmontar la caja de texto.
        if (!reset) setLoadingMore(true);

        try {
            const response = await postCommentService.getAllPostCommentByPostId(postId, page, pagination.pageSize);
            if (response.status) {
                if (reset) {
                    setComments(response.data.postComments);
                } else {
                    setComments(prev => [...prev, ...response.data.postComments]);
                }

                setPagination({
                    page: response.data.page,
                    pageSize: response.data.pageSize,
                    totalRecords: response.data.totalRecords,
                    lastPage: response.data.lastPage
                });
            }
        } catch (err) {
            console.error("Error fetching comments:", err);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    const handleCreateComment = async (e) => {
        e?.preventDefault();
        const text = tidyComment(newComment);
        if (!text || isAdmin || submitting) return;

        setSubmitting(true);
        try {
            const response = await postCommentService.createPostComment({
                postId,
                userId: user?.userId,
                comment: text,
                isActive: true
            });
            if (response.status) {
                setNewComment('');
                fetchComments(1, true);
                if (onCommentAdded) onCommentAdded();
            }
        } catch (err) {
            console.error("Error creating comment:", err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleComposerKeyDown = (e) => {
        // Escritorio: Enter envía y Shift+Enter hace un salto de línea.
        if (e.key === 'Enter' && !e.shiftKey && !touch && !e.nativeEvent.isComposing) {
            e.preventDefault();
            handleCreateComment();
        }
    };

    const startEditing = (comment) => {
        setEditingCommentId(comment.postCommentId);
        setEditValue(comment.comment || '');
    };

    const cancelEditing = () => {
        setEditingCommentId(null);
        setEditValue('');
    };

    const handleUpdateComment = async (commentId) => {
        const text = tidyComment(editValue);
        if (!text || savingEdit) return;

        setSavingEdit(true);
        try {
            const response = await postCommentService.updatePostComment({
                postCommentId: commentId,
                postId,
                userId: user?.userId,
                comment: text,
                isActive: true
            });
            if (response.status) {
                setComments(prev => prev.map(c =>
                    c.postCommentId === commentId
                        ? { ...c, comment: text, updatedAt: new Date().toISOString() }
                        : c
                ));
                cancelEditing();
            }
        } catch (err) {
            console.error("Error updating comment:", err);
        } finally {
            setSavingEdit(false);
        }
    };

    const handleEditKeyDown = (e, commentId) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            cancelEditing();
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleUpdateComment(commentId);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (await confirmDialog(t('common.delete_confirm') || 'Delete this comment?')) {
            try {
                const response = await postCommentService.deletePostComment(commentId);
                if (response.status) {
                    setComments(prev => prev.filter(c => c.postCommentId !== commentId));
                    if (onCommentDeleted) onCommentDeleted();
                }
            } catch (err) {
                console.error("Error deleting comment:", err);
            }
        }
    };

    const toggleExpanded = (commentId) => {
        setExpandedIds(prev => {
            const next = new Set(prev);
            if (next.has(commentId)) next.delete(commentId);
            else next.add(commentId);
            return next;
        });
    };

    // Se considera editado si se guardó más de un minuto después de crearse.
    const wasEdited = (comment) => {
        if (!comment.updatedAt || !comment.createdAt) return false;
        const toUtc = (d) => new Date(d.endsWith('Z') || d.includes('+') ? d : `${d.replace(' ', 'T')}Z`);
        return toUtc(comment.updatedAt) - toUtc(comment.createdAt) > 60 * 1000;
    };

    if (loading) {
        return (
            <div style={{ padding: '1rem', textAlign: 'center' }}>
                <Loader2 size={24} className="animate-spin" color="var(--primary)" />
            </div>
        );
    }

    const composerText = tidyComment(newComment);
    const showCounter = newComment.length >= COUNTER_FROM;

    return (
        <div className="post-comments" style={{ marginTop: '1rem' }}>
            <style>{`
                .post-comments textarea::placeholder { color: var(--text-muted); }
                .post-comments .comment-input:focus {
                    outline: none;
                    border-color: var(--primary) !important;
                    box-shadow: 0 0 0 3px rgba(212, 144, 0, 0.15);
                }
                .post-comments .comment-text.clamped {
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: ${CLAMP_LINES};
                    overflow: hidden;
                }
                .post-comments .comment-action {
                    background: none;
                    border: none;
                    padding: 0;
                    color: var(--text-muted);
                    font-size: 0.75rem;
                    font-weight: 600;
                    cursor: pointer;
                }
                .post-comments .comment-action:hover { color: var(--primary); }
                .post-comments .comment-author:hover { color: var(--primary) !important; }
            `}</style>

            {/* Caja para escribir un comentario */}
            {!isAdmin && (
                <form onSubmit={handleCreateComment} style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', alignItems: 'flex-start' }}>
                    <UserAvatar avatar={user?.avatar} isPremium={isSubscribed} size={36} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ position: 'relative' }}>
                            <AutoGrowTextarea
                                className="comment-input"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                onKeyDown={handleComposerKeyDown}
                                onFocus={() => setComposerFocused(true)}
                                onBlur={() => setComposerFocused(false)}
                                maxLength={MAX_COMMENT_LENGTH}
                                placeholder={t('posts.write_comment') || "Write a comment..."}
                                aria-label={t('posts.write_comment') || "Write a comment"}
                                style={{
                                    display: 'block',
                                    width: '100%',
                                    minHeight: '42px',
                                    padding: '0.65rem 3rem 0.65rem 1rem',
                                    background: 'var(--bg-white)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '1.25rem',
                                    color: 'var(--text-main)',
                                    fontSize: '0.95rem',
                                    lineHeight: '1.5',
                                    fontFamily: 'inherit',
                                    transition: 'border-color 0.2s, box-shadow 0.2s'
                                }}
                            />
                            <button
                                type="submit"
                                disabled={submitting || !composerText}
                                aria-label={t('common.send') || 'Send'}
                                style={{
                                    position: 'absolute', right: '6px', bottom: '6px',
                                    background: 'var(--primary)', border: 'none', borderRadius: '50%',
                                    width: '30px', height: '30px', color: 'white',
                                    cursor: submitting || !composerText ? 'default' : 'pointer',
                                    opacity: submitting || !composerText ? 0.5 : 1,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    transition: 'opacity 0.2s'
                                }}
                            >
                                {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                            </button>
                        </div>
                        {(composerFocused || showCounter) && (
                            <div style={{
                                display: 'flex', justifyContent: 'space-between', gap: '0.5rem',
                                marginTop: '0.35rem', padding: '0 0.75rem',
                                fontSize: '0.7rem', color: 'var(--text-muted)'
                            }}>
                                <span>{!touch && composerFocused ? t('posts.comment_hint') : ''}</span>
                                {showCounter && (
                                    <span style={{ color: newComment.length >= MAX_COMMENT_LENGTH ? 'var(--danger)' : 'inherit' }}>
                                        {newComment.length}/{MAX_COMMENT_LENGTH}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                </form>
            )}

            {/* Lista de comentarios */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {comments.map(comment => {
                    const isEditing = editingCommentId === comment.postCommentId;
                    const long = isLongComment(comment.comment);
                    const expanded = expandedIds.has(comment.postCommentId);
                    const canManage = isAdmin || user?.userId === comment.userId;
                    const authorName = comment.user?.nickName || 'Usuario';

                    return (
                        <div key={comment.postCommentId} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                            <Link to={`/user/${comment.userId}`} style={{ textDecoration: 'none', flexShrink: 0 }}>
                                <UserAvatar
                                    avatar={comment.user?.avatar}
                                    isPremium={Boolean(comment.user?.isPremium)
                                        || (isSubscribed && String(comment.user?.userId) === String(user?.userId))}
                                    size={36}
                                />
                            </Link>

                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{
                                    background: 'var(--bg-light)',
                                    border: '1px solid var(--stroke)',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '0.25rem 1rem 1rem 1rem'
                                }}>
                                    {/* Autor y fecha, igual que en el post */}
                                    <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem' }}>
                                        <Link
                                            to={`/user/${comment.userId}`}
                                            className="comment-author"
                                            style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-main)', textDecoration: 'none', transition: 'color 0.2s' }}
                                        >
                                            {authorName}
                                        </Link>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            {timeAgo(comment.createdAt, i18n.language)}
                                            {wasEdited(comment) && ` · ${t('posts.comment_edited')}`}
                                        </span>
                                    </div>

                                    {isEditing ? (
                                        <div>
                                            <AutoGrowTextarea
                                                autoFocus
                                                className="comment-input"
                                                value={editValue}
                                                onChange={(e) => setEditValue(e.target.value)}
                                                onKeyDown={(e) => handleEditKeyDown(e, comment.postCommentId)}
                                                maxLength={MAX_COMMENT_LENGTH}
                                                style={{
                                                    display: 'block',
                                                    width: '100%',
                                                    padding: '0.5rem 0.75rem',
                                                    background: 'var(--bg-white)',
                                                    border: '1px solid var(--primary)',
                                                    borderRadius: '0.6rem',
                                                    color: 'var(--text-main)',
                                                    fontSize: '0.95rem',
                                                    lineHeight: '1.55',
                                                    fontFamily: 'inherit'
                                                }}
                                            />
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                                    {!touch ? t('posts.comment_edit_hint') : ''}
                                                </span>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button
                                                        type="button"
                                                        onClick={cancelEditing}
                                                        style={{
                                                            background: 'none', border: '1px solid var(--stroke)', borderRadius: '999px',
                                                            padding: '0.3rem 0.9rem', fontSize: '0.8rem', color: 'var(--text-main)', cursor: 'pointer'
                                                        }}
                                                    >
                                                        {t('common.cancel') || 'Cancel'}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpdateComment(comment.postCommentId)}
                                                        disabled={savingEdit || !tidyComment(editValue)}
                                                        style={{
                                                            background: 'var(--primary)', border: 'none', borderRadius: '999px',
                                                            padding: '0.3rem 0.9rem', fontSize: '0.8rem', fontWeight: '600', color: 'white',
                                                            cursor: 'pointer', opacity: savingEdit || !tidyComment(editValue) ? 0.5 : 1,
                                                            display: 'flex', alignItems: 'center', gap: '0.35rem'
                                                        }}
                                                    >
                                                        {savingEdit && <Loader2 size={12} className="animate-spin" />}
                                                        {t('common.save') || 'Save'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div
                                                className={`comment-text ${long && !expanded ? 'clamped' : ''}`}
                                                style={{
                                                    fontSize: '0.95rem',
                                                    lineHeight: '1.55',
                                                    color: 'var(--text-main)',
                                                    whiteSpace: 'pre-wrap',
                                                    overflowWrap: 'anywhere',
                                                    wordBreak: 'break-word'
                                                }}
                                            >
                                                {comment.comment}
                                            </div>
                                            {long && (
                                                <button
                                                    type="button"
                                                    onClick={() => toggleExpanded(comment.postCommentId)}
                                                    style={{
                                                        background: 'none', border: 'none', padding: '0.35rem 0 0',
                                                        color: 'var(--primary)', fontWeight: '600', fontSize: '0.85rem', cursor: 'pointer'
                                                    }}
                                                >
                                                    {expanded ? t('common.see_less') || 'See less' : t('common.see_more') || 'See more'}
                                                </button>
                                            )}
                                        </>
                                    )}
                                </div>

                                {/* Acciones */}
                                {canManage && !isEditing && (
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.35rem', paddingLeft: '0.75rem' }}>
                                        <button type="button" className="comment-action" onClick={() => startEditing(comment)}>
                                            {t('common.edit') || 'Edit'}
                                        </button>
                                        <button type="button" className="comment-action" onClick={() => handleDeleteComment(comment.postCommentId)}>
                                            {t('common.delete') || 'Delete'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Cargar más comentarios */}
            {pagination.page < pagination.lastPage && (
                <button
                    onClick={() => fetchComments(pagination.page + 1)}
                    disabled={loadingMore}
                    style={{
                        background: 'none', border: 'none', color: 'var(--primary)',
                        fontSize: '0.85rem', fontWeight: 'bold', marginTop: '1rem', cursor: 'pointer',
                        padding: '0.5rem 0'
                    }}
                >
                    {loadingMore ? <Loader2 size={14} className="animate-spin" /> : t('common.load_more_comments') || 'Load more comments'}
                </button>
            )}
        </div>
    );
};

export default PostComments;
