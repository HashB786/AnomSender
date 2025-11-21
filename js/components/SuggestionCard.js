// Enhanced Suggestion Card Component with proper delete functionality
function SuggestionCard({ suggestion, onUpvote, onDeleteSuggestion, studentId, animationDelay, showStudentId = false, showDelete = false }) {
    const [isUpvoted, setIsUpvoted] = React.useState(false);
    const [isExpanded, setIsExpanded] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);
    
    // Check if current user has upvoted this suggestion
    React.useEffect(() => {
        if (studentId && suggestion.upvoted_by) {
            setIsUpvoted(suggestion.upvoted_by.includes(studentId));
        }
    }, [studentId, suggestion.upvoted_by]);
    
    const handleUpvote = async () => {
        if (!studentId) {
            notificationManager.show('Please login as student to upvote suggestions', 'error');
            return;
        }
        
        try {
            await onUpvote(suggestion.id, studentId);
            setIsUpvoted(true);
            notificationManager.show('Suggestion upvoted successfully!', 'success');
        } catch (error) {
            // Error is handled in the parent component
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this suggestion? This action cannot be undone.')) {
            setIsDeleting(true);
            try {
                await onDeleteSuggestion(suggestion.id);
                notificationManager.show('Suggestion deleted successfully!', 'success');
            } catch (error) {
                notificationManager.show('Failed to delete suggestion. Please try again.', 'error');
            }
            setIsDeleting(false);
        }
    };
    
    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    };
    
    const displayContent = isExpanded || suggestion.content.length <= 150 
        ? suggestion.content 
        : utils.truncateText(suggestion.content, 150);
    
    const shouldShowStudentId = showStudentId && suggestion.student_id;
    const canDelete = showDelete && suggestion.student_id === studentId;
    const canUpvote = studentId && !isUpvoted;
    
    return React.createElement('div', { 
        className: 'card p-4 fade-in hover-lift',
        style: { 
            animationDelay: `${animationDelay}s`,
            borderLeft: `4px solid ${utils.getCategoryColor(suggestion.category)}`,
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }
    },
        React.createElement('div', { className: 'flex-between mb-3' },
            React.createElement('div', { className: 'flex gap-2 flex-wrap' },
                React.createElement('span', { 
                    className: 'badge badge-primary',
                    style: { 
                        background: utils.getCategoryColor(suggestion.category),
                        color: 'white'
                    }
                }, 
                    React.createElement('i', { 
                        className: `fas fa-${suggestion.category === 'facilities' ? 'building' : 
                                  suggestion.category === 'academics' ? 'graduation-cap' :
                                  suggestion.category === 'events' ? 'calendar' :
                                  suggestion.category === 'safety' ? 'shield-alt' :
                                  suggestion.category === 'cafeteria' ? 'utensils' :
                                  suggestion.category === 'wellness' ? 'heart' : 'lightbulb'}`,
                        style: { marginRight: '0.375rem' }
                    }),
                    suggestion.category.charAt(0).toUpperCase() + suggestion.category.slice(1)
                ),
                
                suggestion.urgent && 
                    React.createElement('span', { className: 'badge badge-error' },
                        React.createElement('i', { className: 'fas fa-exclamation-triangle', style: { marginRight: '0.375rem' } }),
                        'Urgent'
                    ),
                    
                suggestion.visibility === 'private' && 
                    React.createElement('span', { className: 'badge badge-secondary' },
                        React.createElement('i', { className: 'fas fa-lock', style: { marginRight: '0.375rem' } }),
                        'Private'
                    )
            ),
            
            React.createElement('div', { className: 'flex gap-2' },
                React.createElement('span', { 
                    className: 'badge',
                    style: { 
                        background: utils.getStatusColor(suggestion.status),
                        color: 'white',
                        textTransform: 'capitalize'
                    }
                }, 
                    React.createElement('i', { 
                        className: `fas fa-${suggestion.status === 'pending' ? 'clock' : 
                                  suggestion.status === 'in-progress' ? 'sync-alt' : 'check-circle'}`,
                        style: { marginRight: '0.375rem' }
                    }),
                    suggestion.status.replace('-', ' ')
                )
            )
        ),

        React.createElement('p', { 
            style: { 
                color: 'var(--text-primary)', 
                marginBottom: '1rem',
                lineHeight: '1.6',
                flex: '1',
                fontSize: '0.95rem'
            }
        }, displayContent),
        
        suggestion.content.length > 150 && 
            React.createElement('button', {
                onClick: toggleExpand,
                className: 'btn btn-secondary btn-sm',
                style: { 
                    marginBottom: '1rem', 
                    alignSelf: 'flex-start',
                    fontSize: '0.85rem'
                }
            }, 
                React.createElement('i', { 
                    className: `fas fa-${isExpanded ? 'chevron-up' : 'chevron-down'}`, 
                    style: { marginRight: '0.5rem' } 
                }),
                isExpanded ? 'Show Less' : 'Read More'
            ),

        shouldShowStudentId && 
            React.createElement('div', { 
                style: { 
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border-color)'
                }
            },
                React.createElement('i', { className: 'fas fa-user-graduate', style: { marginRight: '0.5rem' } }),
                `Student ID: ${suggestion.student_id}`
            ),

        React.createElement('div', { className: 'flex-between mt-auto' },
            React.createElement('div', { className: 'flex gap-2' },
                React.createElement('button', {
                    onClick: handleUpvote,
                    className: `btn ${isUpvoted ? 'btn-success' : 'btn-secondary'} btn-sm`,
                    disabled: !canUpvote || isUpvoted,
                    style: { minWidth: '100px' }
                },
                    isUpvoted ? 
                        React.createElement(React.Fragment, null,
                            React.createElement('i', { className: 'fas fa-check', style: { marginRight: '0.5rem' } }),
                            `Upvoted (${suggestion.upvotes || 0})`
                        )
                    :
                        React.createElement(React.Fragment, null,
                            React.createElement('i', { className: 'fas fa-arrow-up', style: { marginRight: '0.5rem' } }),
                            `Upvote (${suggestion.upvotes || 0})`
                        )
                ),

                canDelete && 
                    React.createElement('button', {
                        onClick: handleDelete,
                        className: 'btn btn-error btn-sm',
                        disabled: isDeleting,
                        style: { minWidth: '90px' }
                    },
                        isDeleting ? 
                            React.createElement(React.Fragment, null,
                                React.createElement('div', { 
                                    className: 'spinner spinner-double',
                                    style: { 
                                        width: '14px', 
                                        height: '14px', 
                                        border: '2px solid transparent', 
                                        borderTop: '2px solid white', 
                                        borderRight: '2px solid white',
                                        borderRadius: '50%',
                                        marginRight: '0.5rem'
                                    } 
                                }),
                                'Deleting...'
                            )
                        :
                            React.createElement(React.Fragment, null,
                                React.createElement('i', { className: 'fas fa-trash', style: { marginRight: '0.5rem' } }),
                                'Delete'
                            )
                    )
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
                    marginTop: '1rem',
                    padding: '1.25rem',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-xl)',
                    borderLeft: '4px solid var(--primary-500)',
                    border: '1px solid var(--border-color)'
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
                    React.createElement('i', { 
                        className: 'fas fa-reply', 
                        style: { 
                            color: 'var(--primary-500)',
                            fontSize: '1.1rem'
                        } 
                    }),
                    React.createElement('strong', { 
                        style: { 
                            color: 'var(--primary-500)',
                            fontSize: '0.95rem'
                        } 
                    }, 'Admin Response')
                ),
                React.createElement('p', { 
                    style: { 
                        margin: '0',
                        color: 'var(--text-secondary)',
                        lineHeight: '1.6',
                        fontSize: '0.9rem'
                    } 
                }, suggestion.admin_response)
            ),

        suggestion.admin_notes && 
            React.createElement('div', { 
                style: { 
                    marginTop: '1rem',
                    padding: '1rem',
                    background: 'var(--bg-glass)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px dashed var(--border-color)'
                }
            },
                React.createElement('div', { 
                    style: { 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        marginBottom: '0.5rem'
                    } 
                },
                    React.createElement('i', { 
                        className: 'fas fa-sticky-note', 
                        style: { 
                            color: 'var(--text-muted)',
                            fontSize: '0.9rem'
                        } 
                    }),
                    React.createElement('strong', { 
                        style: { 
                            color: 'var(--text-muted)',
                            fontSize: '0.85rem'
                        } 
                    }, 'Admin Note'),
                    suggestion.admin_notes_author && 
                        React.createElement('span', { 
                            style: { 
                                color: 'var(--text-muted)',
                                fontSize: '0.8rem',
                                marginLeft: 'auto'
                            }
                        }, `by ${suggestion.admin_notes_author}`)
                ),
                React.createElement('p', { 
                    style: { 
                        margin: '0',
                        color: 'var(--text-secondary)',
                        lineHeight: '1.5',
                        fontSize: '0.85rem'
                    } 
                }, suggestion.admin_notes)
            )
    );
}