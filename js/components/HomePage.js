// Home Page Component
function HomePage({ studentId, onPageChange, onSuggestionSubmit, onUpvote, suggestions }) {
    const [sortOrder, setSortOrder] = React.useState('newest'); // 'newest', 'oldest', 'popular'
    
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

    const publicSuggestions = getSortedSuggestions(suggestions.filter(s => s.visibility === 'public')).slice(0, 5);
    
    React.useEffect(() => {
        // Add some interactive animations
        const cards = document.querySelectorAll('.card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }, []);
    
    return React.createElement('div', { className: 'fade-in' },
        React.createElement('div', { className: 'container' },
            // Hero Section
            React.createElement('div', { className: 'hero-section' },
                React.createElement('div', { className: 'float', style: { position: 'relative', zIndex: 2 } },
                    React.createElement('h1', { 
                        style: { 
                            fontSize: '3.5rem', 
                            fontWeight: '800',
                            marginBottom: '1rem',
                            background: 'linear-gradient(135deg, #fff 0%, #e0f2fe 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        } 
                    }, 'StudentVoice'),
                    React.createElement('p', { 
                        style: { 
                            fontSize: '1.5rem', 
                            color: 'rgba(255,255,255,0.9)',
                            maxWidth: '600px',
                            margin: '0 auto 2.5rem',
                            fontWeight: '300'
                        } 
                    }, 'Amplifying Student Voices. Share feedback securely and anonymously.'),
                    
                    React.createElement('div', { className: 'flex-center gap-4 flex-wrap' },
                        !studentId ? 
                            React.createElement('button', {
                                className: 'btn btn-primary btn-lg pulse',
                                onClick: () => onPageChange('student-login')
                            }, 
                                React.createElement('i', { className: 'fas fa-graduation-cap', style: { marginRight: '0.5rem' } }),
                                'Student Login'
                            )
                        : 
                            React.createElement('button', {
                                className: 'btn btn-primary btn-lg',
                                onClick: () => onPageChange('submit-suggestion')
                            }, 
                                React.createElement('i', { className: 'fas fa-plus', style: { marginRight: '0.5rem' } }),
                                'Submit Suggestion'
                            ),
                            
                        React.createElement('button', {
                            className: 'btn btn-secondary btn-lg',
                            onClick: () => {
                                const element = document.querySelector('.feature-grid');
                                element.scrollIntoView({ behavior: 'smooth' });
                            }
                        },
                            React.createElement('i', { className: 'fas fa-info-circle', style: { marginRight: '0.5rem' } }),
                            'Learn More'
                        )
                    )
                )
            ),
            
            // Features Grid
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
                        className: 'feature-card fade-in',
                        style: { animationDelay: `${index * 0.2}s` }
                    },
                        React.createElement('div', { className: 'feature-icon' },
                            React.createElement('i', { className: feature.icon })
                        ),
                        React.createElement('h3', { 
                            style: { 
                                fontSize: '1.5rem', 
                                fontWeight: '700',
                                marginBottom: '1rem',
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
            ),
            
            // Stats
            React.createElement('div', { className: 'stats-grid' },
                [
                    { number: suggestions.length, label: 'Total Suggestions' },
                    { number: suggestions.filter(s => s.status === 'completed').length, label: 'Implemented' },
                    { number: publicSuggestions.length, label: 'Public Suggestions' },
                    { number: suggestions.filter(s => s.urgent).length, label: 'Urgent Issues' }
                ].map((stat, index) =>
                    React.createElement('div', {
                        key: index,
                        className: 'stat-card fade-in',
                        style: { animationDelay: `${index * 0.15}s` }
                    },
                        React.createElement('div', { className: 'stat-number' }, stat.number),
                        React.createElement('div', { style: { color: 'var(--text-secondary)', fontWeight: '600' } }, stat.label)
                    )
                )
            ),
            
            // Public Suggestions Preview
            React.createElement('div', { className: 'card p-8' },
                React.createElement('div', { className: 'flex-between mb-8 flex-wrap gap-4' },
                    React.createElement('h2', { 
                        style: { 
                            fontSize: '2rem', 
                            fontWeight: '800',
                            background: 'var(--gradient-primary)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }
                    }, 'Recent Public Suggestions'),
                    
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
                        }, 'Most Popular')
                    )
                ),
                
                publicSuggestions.length > 0 ? 
                    React.createElement('div', { className: 'flex-column gap-6' },
                        publicSuggestions.map((suggestion, index) =>
                            React.createElement(SuggestionCard, {
                                key: suggestion.id,
                                suggestion: suggestion,
                                onUpvote: onUpvote,
                                studentId: studentId,
                                animationDelay: index * 0.1,
                                showStudentId: false // Never show student IDs in public view
                            })
                        )
                    )
                : 
                    React.createElement('div', { className: 'text-center p-8' },
                        React.createElement('i', { 
                            className: 'fas fa-inbox',
                            style: { fontSize: '4rem', color: 'var(--text-muted)', marginBottom: '1.5rem', opacity: 0.5 }
                        }),
                        React.createElement('h3', { 
                            style: { 
                                color: 'var(--text-secondary)', 
                                marginBottom: '0.5rem',
                                fontSize: '1.5rem',
                                fontWeight: '600'
                            } 
                        }, 'No public suggestions yet'),
                        React.createElement('p', { 
                            style: { 
                                color: 'var(--text-muted)',
                                fontSize: '1.1rem',
                                marginBottom: '2rem'
                            } 
                        }, 'Be the first to share your suggestion and make a difference!'),
                        React.createElement('button', {
                            className: 'btn btn-primary btn-lg',
                            onClick: () => onPageChange(studentId ? 'submit-suggestion' : 'student-login')
                        }, 'Share Your Idea')
                    )
            )
        )
    );
}