// Student Dashboard Component
function StudentDashboard({ studentId, suggestions, onPageChange, onUpvote }) {
    const studentSuggestions = suggestions.filter(s => s.student_id === studentId);
    
    return React.createElement('div', { className: 'fade-in' },
        React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'card p-8 mb-8 card-glow' },
                React.createElement('div', { className: 'flex-between flex-wrap gap-4' },
                    React.createElement('div', null,
                        React.createElement('h1', { 
                            style: { 
                                fontSize: '2.5rem', 
                                fontWeight: '800', 
                                marginBottom: '0.5rem',
                                background: 'var(--gradient-primary)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            } 
                        }, 'My Dashboard'),
                        React.createElement('p', { 
                            style: { 
                                color: 'var(--text-secondary)',
                                fontSize: '1.1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            } 
                        },
                            React.createElement('i', { className: 'fas fa-user-graduate' }),
                            `Student ID: ${studentId}`
                        )
                    ),
                    
                    React.createElement('button', {
                        className: 'btn btn-primary btn-lg pulse',
                        onClick: () => onPageChange('submit-suggestion')
                    }, 
                        React.createElement('i', { className: 'fas fa-plus', style: { marginRight: '0.5rem' } }),
                        'New Suggestion'
                    )
                )
            ),
            
            studentSuggestions.length > 0 ? 
                React.createElement('div', { className: 'flex-column gap-6' },
                    studentSuggestions.map((suggestion, index) =>
                        React.createElement(SuggestionCard, {
                            key: suggestion.id,
                            suggestion: suggestion,
                            onUpvote: onUpvote,
                            studentId: studentId,
                            animationDelay: index * 0.1,
                            showStudentId: true // Show student ID since it's their own dashboard
                        })
                    )
                )
            : 
                React.createElement('div', { className: 'card p-12 text-center card-glow' },
                    React.createElement('div', { 
                        className: 'flex-center mb-6',
                        style: { 
                            width: '120px', 
                            height: '120px', 
                            borderRadius: '50%',
                            background: 'var(--gradient-primary)',
                            margin: '0 auto',
                            opacity: 0.8
                        } 
                    },
                        React.createElement('i', { 
                            className: 'fas fa-lightbulb',
                            style: { fontSize: '3rem', color: 'white' }
                        })
                    ),
                    React.createElement('h3', { 
                        style: { 
                            color: 'var(--text-secondary)', 
                            marginBottom: '1rem',
                            fontSize: '1.75rem',
                            fontWeight: '700'
                        } 
                    }, 'No suggestions yet'),
                    React.createElement('p', { 
                        style: { 
                            color: 'var(--text-muted)', 
                            marginBottom: '2rem',
                            fontSize: '1.1rem',
                            maxWidth: '400px',
                            margin: '0 auto'
                        } 
                    }, 'Start by submitting your first suggestion and make your voice heard!'),
                    React.createElement('button', {
                        className: 'btn btn-primary btn-lg',
                        onClick: () => onPageChange('submit-suggestion')
                    }, 
                        React.createElement('i', { className: 'fas fa-rocket', style: { marginRight: '0.5rem' } }),
                        'Submit Your First Suggestion'
                    )
                )
        )
    );
}