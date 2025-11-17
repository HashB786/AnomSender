// Suggestion Card Component
function SuggestionCard({ suggestion, onUpvote, studentId, animationDelay, showStudentId = false }) {
    const [isUpvoted, setIsUpvoted] = React.useState(false);
    const [isExpanded, setIsExpanded] = React.useState(false);
    
    const handleUpvote = () => {
        if (!studentId) {
            notificationManager.show('Please login as student to upvote', 'error');
            return;
        }
        
        onUpvote(suggestion.id, studentId);
        setIsUpvoted(true);
        notificationManager.show('Suggestion upvoted!', 'success');
    };
    
    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    };
    
    const displayContent = isExpanded || suggestion.content.length <= 150 
        ? suggestion.content 
        : utils.truncateText(suggestion.content, 150);
    
    // Only show student ID if explicitly allowed (admin dashboard or student's own dashboard)
    const shouldShowStudentId = showStudentId && suggestion.student_id;
    
    return React.createElement('div', { 
        className: 'card p-6 card-hover card-glow fade-in',
        style: { 
            animationDelay: `${animationDelay}s`,
            borderLeft: `4px solid ${utils.getCategoryColor(suggestion.category)}`
        }
    },
        React.createElement('div', { className: 'flex-between mb-4' },
            React.createElement('div', { className: 'flex gap-2 flex-wrap' },
                React.createElement('span', { 
                    className: 'badge badge-primary',
                    style: { 
                        background: utils.getCategoryColor(suggestion.category)
                    }
                }, 
                    React.createElement('i', { 
                        className: `fas fa-${suggestion.category === 'facilities' ? 'building' : 
                                  suggestion.category === 'academics' ? 'graduation-cap' :
                                  suggestion.category === 'events' ? 'calendar' :
                                  suggestion.category === 'safety' ? 'shield-alt' :
                                  suggestion.category === 'cafeteria' ? 'utensils' :
                                  suggestion.category === 'wellness' ? 'heart' : 'lightbulb'}`,
                        style: { marginRight: '0.25rem' }
                    }),
                    suggestion.category
                ),
                
                suggestion.urgent && 
                    React.createElement('span', { className: 'badge badge-error' },
                        React.createElement('i', { className: 'fas fa-exclamation-triangle', style: { marginRight: '0.25rem' } }),
                        'Urgent'
                    ),
                    
                suggestion.visibility === 'private' && 
                    React.createElement('span', { className: 'badge badge-secondary' },
                        React.createElement('i', { className: 'fas fa-lock', style: { marginRight: '0.25rem' } }),
                        'Private'
                    )
            ),
            
            React.createElement('div', { className: 'flex gap-2' },
                React.createElement('span', { 
                    className: 'badge',
                    style: { 
                        background: utils.getStatusColor(suggestion.status),
                        color: 'white'
                    }
                }, 
                    React.createElement('i', { 
                        className: `fas fa-${suggestion.status === 'pending' ? 'clock' : 
                                  suggestion.status === 'in-progress' ? 'sync' : 'check'}`,
                        style: { marginRight: '0.25rem' }
                    }),
                    suggestion.status.replace('-', ' ')
                )
            )
        ),

        React.createElement('p', { 
            style: { 
                color: 'var(--text-primary)', 
                marginBottom: '1rem',
                lineHeight: '1.7',
                fontSize: '1.05rem'
            }
        }, displayContent),
        
        suggestion.content.length > 150 && 
            React.createElement('button', {
                onClick: toggleExpand,
                className: 'btn btn-secondary btn-sm',
                style: { marginBottom: '1rem' }
            }, 
                React.createElement('i', { className: `fas fa-${isExpanded ? 'chevron-up' : 'chevron-down'}`, style: { marginRight: '0.25rem' } }),
                isExpanded ? 'Show Less' : 'Read More'
            ),

        // Student ID - Only show if allowed
        shouldShowStudentId && 
            React.createElement('div', { 
                style: { 
                    marginBottom: '1rem',
                    padding: '0.5rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)'
                }
            },
                React.createElement('i', { className: 'fas fa-user-graduate', style: { marginRight: '0.5rem' } }),
                `Student: ${suggestion.student_id}`
            ),

        React.createElement('div', { className: 'flex-between' },
            React.createElement('button', {
                onClick: handleUpvote,
                className: `btn ${isUpvoted ? 'btn-success' : 'btn-secondary'} btn-sm`,
                disabled: isUpvoted || !studentId
            },
                React.createElement('i', { className: 'fas fa-arrow-up', style: { marginRight: '0.5rem' } }),
                `Upvote (${suggestion.upvotes || 0})`
            ),
            
            React.createElement('div', { 
                style: { 
                    fontSize: '0.875rem', 
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                } 
            },
                React.createElement('i', { className: 'far fa-clock' }),
                utils.formatDate(suggestion.created_at)
            )
        ),
        
        suggestion.admin_response && 
            React.createElement('div', { 
                style: { 
                    marginTop: '1.5rem',
                    padding: '1.5rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    borderLeft: '4px solid var(--primary-500)'
                }
            },
                React.createElement('div', { 
                    style: { 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        marginBottom: '0.75rem'
                    } 
                },
                    React.createElement('i', { className: 'fas fa-reply', style: { color: 'var(--primary-500)' } }),
                    React.createElement('strong', { style: { color: 'var(--primary-500)' } }, 'Admin Response')
                ),
                React.createElement('p', { 
                    style: { 
                        margin: '0',
                        color: 'var(--text-secondary)',
                        lineHeight: '1.6'
                    } 
                }, suggestion.admin_response)
            )
    );
}