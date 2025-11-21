// Enhanced Home Page Component with fixed image containers
function HomePage({ studentId, onPageChange, onSuggestionSubmit, onUpvote, onDeleteSuggestion, suggestions, onRefresh }) {
    const [sortOrder, setSortOrder] = React.useState('newest');
    
    // Sort suggestions based on sort order
    const getSortedSuggestions = (suggestionsList) => {
        let sorted = [...suggestionsList];
        
        switch (sortOrder) {
            case 'popular':
                return sorted.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
            case 'oldest':
                return sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
            case 'newest':
            default:
                return sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        }
    };

    const publicSuggestions = getSortedSuggestions(suggestions.filter(s => s.visibility === 'public')).slice(0, 6);
    
    return React.createElement('div', { className: 'fade-in' },
        React.createElement('div', { className: 'container' },
            // Enhanced Hero Section with Fixed Image Containers
            React.createElement('div', { className: 'hero-section' },
                React.createElement('div', { 
                    className: 'hero-content',
                    style: { 
                        position: 'relative',
                        minHeight: '200px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.5rem 0'
                    } 
                },
                    // Left Image - Fixed container size
                    React.createElement('div', { 
                        style: { 
                            position: 'absolute',
                            left: '0',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            zIndex: 1,
                            width: '180px',
                            height: '280px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        } 
                    },
                        React.createElement('img', {
                            src: 'materials/right-removebg - Copy.png',
                            alt: 'Student collaboration',
                            style: { 
                                maxWidth: '200%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                                borderRadius: 'var(--radius-lg)'
                            }
                        }),
                        React.createElement('img', {
                            src: 'materials/right-removebg - Copy.png',
                            alt: 'Student collaboration',
                            style: { 
                                visibility: 'hidden',
                                maxWidth: '200%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                                borderRadius: 'var(--radius-lg)'
                            }
                        })

                    ),
                    
                    


                    // Center Content
                    React.createElement('div', { 
                        style: { 
                            textAlign: 'center',
                            maxWidth: '600px',
                            zIndex: 2,
                            position: 'relative',
                            padding: '0 20px'
                        } 
                    },
                        React.createElement('h1', { 
                            style: { 
                                fontSize: '3.5rem', 
                                fontWeight: '800',
                                marginBottom: '1rem',
                                color: 'white'
                            } 
                        }, 'StudentVoice'),
                        React.createElement('p', { 
                            style: { 
                                fontSize: '1.25rem', 
                                color: 'rgba(255,255,255,0.9)',
                                margin: '0 auto 2rem',
                                fontWeight: '400',
                                lineHeight: '1.6'
                            } 
                        }, 'Amplifying Student Voices. Share feedback securely and anonymously.'),
                        
                        React.createElement('div', { className: 'flex-center gap-4 flex-wrap' },
                            !studentId ? 
                                React.createElement('button', {
                                    className: 'btn btn-secondary btn-lg hover-lift pulse',
                                    onClick: () => onPageChange('student-login')
                                }, 
                                    React.createElement('i', { className: 'fas fa-graduation-cap', style: { marginRight: '0.5rem' } }),
                                    'Student Login'
                                )
                            : 
                                React.createElement('button', {
                                    className: 'btn btn-secondary btn-lg hover-lift pulse',
                                    onClick: () => onPageChange('submit-suggestion')
                                }, 
                                    React.createElement('i', { className: 'fas fa-plus', style: { marginRight: '0.5rem' } }),
                                    'Submit Suggestion'
                                )
                        )
                    ),
                    
                    // Right Image - Fixed container size
                    React.createElement('div', { 
                        style: { 
                            position: 'absolute',
                            right: '0',
                            top: '50%',
                            right: '-9%',
                            transform: 'translateY(-50%)',
                            zIndex: 1,
                            width: '280px',
                            height: '280px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center'
                        } 
                    },
                        React.createElement('img', {
                            src: 'materials/left-removebg - Copy.png',
                            alt: 'Student feedback',
                            style: { 
                                visibility: "hidden",
                                maxWidth: '100%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                                borderRadius: 'var(--radius-lg)'
                            }
                        }),
                        React.createElement('img', {
                            src: 'materials/left-removebg - Copy.png',
                            alt: 'Student feedback',
                            style: { 
                                maxWidth: '100%',
                                maxHeight: '100%',
                                objectFit: 'contain',
                                borderRadius: 'var(--radius-lg)'
                            }
                        })
                    )
                    
                )
            ),
            
            // Rest of the component remains unchanged...
            React.createElement('section', { className: 'mb-8' },
                React.createElement('div', { className: 'text-center mb-8' },
                    React.createElement('h2', { 
                        style: { 
                            fontSize: '2.5rem', 
                            fontWeight: '700',
                            marginBottom: '1rem',
                            color: 'var(--text-primary)'
                        } 
                    }, 'Why StudentVoice?'),
                    React.createElement('p', { 
                        style: { 
                            color: 'var(--text-secondary)',
                            fontSize: '1.1rem',
                            maxWidth: '600px',
                            margin: '0 auto'
                        } 
                    }, 'A professional platform for student feedback')
                ),
                
                React.createElement('div', { className: 'feature-grid' },
                    [
                        {
                            icon: 'fas fa-user-secret',
                            title: 'Complete Anonymity',
                            description: 'Share your thoughts without revealing your identity. Your privacy is our priority.'
                        },
                        {
                            icon: 'fas fa-shield-alt',
                            title: 'Secure Platform',
                            description: 'Enterprise-grade security ensures your feedback remains confidential and protected.'
                        },
                        {
                            icon: 'fas fa-rocket',
                            title: 'Quick & Easy',
                            description: 'Submit suggestions in seconds. No complicated forms or lengthy processes.'
                        },
                        {
                            icon: 'fas fa-chart-line',
                            title: 'Track Progress',
                            description: 'See how your suggestions are being implemented and make a real impact.'
                        }
                    ].map((feature, index) => 
                        React.createElement('div', {
                            key: index,
                            className: 'feature-card fade-in'
                        },
                            React.createElement('div', { className: 'feature-icon' },
                                React.createElement('i', { className: feature.icon })
                            ),
                            React.createElement('h3', { 
                                style: { 
                                    fontSize: '1.25rem', 
                                    fontWeight: '600',
                                    marginBottom: '0.75rem',
                                    color: 'var(--text-primary)'
                                } 
                            }, feature.title),
                            React.createElement('p', { 
                                style: { 
                                    color: 'var(--text-secondary)',
                                    lineHeight: '1.6'
                                } 
                            }, feature.description)
                        )
                    )
                )
            ),
            
            // Enhanced Stats Section with Fixed Layout
            React.createElement('section', { className: 'mb-8' },
                React.createElement('div', { className: 'stats-grid' },
                    [
                        { number: suggestions.length, label: 'Total Suggestions', icon: 'fas fa-inbox' },
                        { number: suggestions.filter(s => s.status === 'completed').length, label: 'Implemented', icon: 'fas fa-check-circle' },
                        { number: publicSuggestions.length, label: 'Public Suggestions', icon: 'fas fa-eye' },
                        { number: suggestions.filter(s => s.urgent).length, label: 'Urgent Issues', icon: 'fas fa-exclamation-triangle' }
                    ].map((stat, index) =>
                        React.createElement('div', {
                            key: index,
                            className: 'stat-card fade-in hover-lift',
                            style: { 
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center'
                            }
                        },
                            React.createElement('div', { 
                                className: 'stat-number',
                                style: { 
                                    marginBottom: '0.5rem',
                                    fontSize: '3rem'
                                }
                            }, stat.number),
                            
                            React.createElement('div', { 
                                style: { 
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.5rem'
                                }
                            },
                                React.createElement('i', { 
                                    className: stat.icon,
                                    style: { 
                                        fontSize: '2rem',
                                        color: 'var(--primary-500)'
                                    }
                                }),
                                React.createElement('div', { 
                                    style: { 
                                        color: 'var(--text-secondary)', 
                                        fontWeight: '600',
                                        fontSize: '0.9rem'
                                    } 
                                }, stat.label)
                            )
                        )
                    )
                )
            ),
            
            // Enhanced Public Suggestions
            React.createElement('section', null,
                React.createElement('div', { className: 'card p-6 card-glow' },
                    React.createElement('div', { className: 'flex-between mb-6 flex-wrap gap-4' },
                        React.createElement('h2', { 
                            style: { 
                                fontSize: '2rem', 
                                fontWeight: '700',
                                color: 'var(--text-primary)'
                            }
                        }, 'Recent Suggestions'),
                        
                        React.createElement('div', { className: 'flex gap-2' },
                            React.createElement('button', {
                                className: `btn btn-sm ${sortOrder === 'newest' ? 'btn-primary' : 'btn-secondary'}`,
                                onClick: () => setSortOrder('newest')
                            }, 'Newest'),
                            React.createElement('button', {
                                className: `btn btn-sm ${sortOrder === 'oldest' ? 'btn-primary' : 'btn-secondary'}`,
                                onClick: () => setSortOrder('oldest')
                            }, 'Oldest'),
                            React.createElement('button', {
                                className: `btn btn-sm ${sortOrder === 'popular' ? 'btn-primary' : 'btn-secondary'}`,
                                onClick: () => setSortOrder('popular')
                            }, 'Popular')
                        )
                    ),
                    
                    publicSuggestions.length > 0 ? 
                        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
                            publicSuggestions.map((suggestion, index) =>
                                React.createElement(SuggestionCard, {
                                    key: suggestion.id,
                                    suggestion: suggestion,
                                    onUpvote: onUpvote,
                                    onDeleteSuggestion: onDeleteSuggestion,
                                    studentId: studentId,
                                    animationDelay: index * 0.1,
                                    showStudentId: false,
                                    showDelete: false
                                })
                            )
                        )
                    : 
                        React.createElement('div', { className: 'text-center p-8' },
                            React.createElement('i', { 
                                className: 'fas fa-inbox',
                                style: { fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }
                            }),
                            React.createElement('h3', { 
                                style: { 
                                    color: 'var(--text-secondary)', 
                                    marginBottom: '0.5rem',
                                    fontSize: '1.5rem',
                                    fontWeight: '600'
                                } 
                            }, 'No suggestions yet'),
                            React.createElement('p', { 
                                style: { 
                                    color: 'var(--text-muted)',
                                    marginBottom: '2rem'
                                } 
                            }, 'Be the first to share your suggestion!'),
                            React.createElement('button', {
                                className: 'btn btn-primary hover-lift',
                                onClick: () => onPageChange(studentId ? 'submit-suggestion' : 'student-login')
                            }, 'Share Your Idea')
                        )
                )
            )
        )
    );
}