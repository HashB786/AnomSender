// Enhanced Student Login Component
function StudentLogin({ onLogin, onBack }) {
    const [studentId, setStudentId] = React.useState('');
    const [isValid, setIsValid] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(false);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        if (utils.validateStudentId(studentId)) {
            storage.saveStudentId(studentId);
            onLogin(studentId);
            notificationManager.show('Successfully logged in! Welcome to StudentVoice!', 'success');
        } else {
            notificationManager.show('Invalid student ID. Please check and try again.', 'error');
        }
        
        setIsLoading(false);
    };
    
    const handleIdChange = (value) => {
        setStudentId(value);
        if (value) {
            setIsValid(utils.validateStudentId(value));
        } else {
            setIsValid(null);
        }
    };
    
    return React.createElement('div', { className: 'flex-center', style: { minHeight: '80vh' } },
        React.createElement('div', { 
            className: 'card p-8 card-glow backdrop-glass', 
            style: { maxWidth: '480px', width: '100%' } 
        },
            React.createElement('div', { className: 'text-center mb-8' },
                React.createElement('div', { 
                    className: 'flex-center mb-4',
                    style: { 
                        width: '80px', 
                        height: '80px', 
                        borderRadius: '50%',
                        background: 'var(--gradient-primary)',
                        margin: '0 auto',
                        boxShadow: 'var(--shadow-lg)'
                    } 
                },
                    React.createElement('i', { 
                        className: 'fas fa-graduation-cap',
                        style: { fontSize: '2rem', color: 'white' }
                    })
                ),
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
                }, 'StudentVoice Login'),
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem'
                    } 
                }, 'Enter your student ID to access your dashboard and make your voice heard')
            ),
            
            React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' }, 
                        React.createElement('i', { className: 'fas fa-id-card', style: { marginRight: '0.5rem' } }),
                        'Student ID'
                    ),
                    React.createElement('input', {
                        type: 'text',
                        value: studentId,
                        onChange: (e) => handleIdChange(e.target.value),
                        className: 'form-input',
                        placeholder: 'Enter your student ID (e.g., STU-2024-001)',
                        required: true,
                        style: { 
                            borderColor: isValid === true ? 'var(--success-500)' : 
                                        isValid === false ? 'var(--error-500)' : 
                                        'var(--border-color)'
                        },
                        autoComplete: 'username'
                    }),
                    isValid !== null && 
                        React.createElement('div', { 
                            style: { 
                                fontSize: '0.875rem', 
                                color: isValid ? 'var(--success-500)' : 'var(--error-500)',
                                marginTop: '0.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.25rem'
                            }
                        }, 
                            React.createElement('i', { 
                                className: `fas fa-${isValid ? 'check-circle' : 'exclamation-circle'}` 
                            }),
                            isValid ? 'Valid student ID' : 'Invalid student ID'
                        )
                ),

                React.createElement('div', { className: 'flex gap-4' },
                    React.createElement('button', {
                        type: 'submit',
                        className: 'btn btn-primary hover-lift',
                        style: { flex: 1 },
                        disabled: isLoading
                    }, 
                        isLoading ? 
                            React.createElement(React.Fragment, null,
                                React.createElement('div', { 
                                    className: 'spinner',
                                    style: { 
                                        width: '16px', 
                                        height: '16px', 
                                        border: '2px solid transparent', 
                                        borderTop: '2px solid white', 
                                        borderRadius: '50%',
                                        marginRight: '0.5rem'
                                    } 
                                }),
                                'Signing In...'
                            )
                        : 
                            React.createElement(React.Fragment, null,
                                React.createElement('i', { className: 'fas fa-sign-in-alt', style: { marginRight: '0.5rem' } }),
                                'Login'
                            )
                    ),
                    
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-secondary hover-lift',
                        onClick: onBack,
                        style: { flex: 1 }
                    }, 
                        React.createElement('i', { className: 'fas fa-arrow-left', style: { marginRight: '0.5rem' } }),
                        'Back to Home'
                    )
                )
            ),
            
            React.createElement('div', { 
                style: { 
                    marginTop: '2rem', 
                    padding: '1.5rem', 
                    background: 'var(--bg-secondary)', 
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '0.9rem'
                } 
            },
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-muted)', 
                        marginBottom: '0.75rem',
                        fontWeight: '600'
                    } 
                }, 
                    React.createElement('i', { className: 'fas fa-lightbulb', style: { marginRight: '0.5rem' } }),
                    'Sample Student IDs:'
                ),
                React.createElement('div', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                        gap: '0.5rem'
                    } 
                },
                    validStudentIds.slice(0, 4).map(id => 
                        React.createElement('div', { 
                            key: id,
                            style: { 
                                padding: '0.5rem',
                                background: 'var(--bg-primary)',
                                borderRadius: 'var(--radius-md)',
                                textAlign: 'center',
                                fontSize: '0.8rem',
                                border: '1px solid var(--border-color)'
                            }
                        }, id)
                    )
                )
            )
        )
    );
}