// Admin Login Component
function AdminLogin({ onLogin, onBack }) {
    const [credentials, setCredentials] = React.useState({ username: '', password: '' });
    const [isLoading, setIsLoading] = React.useState(false);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        const admin = await databaseService.verifyAdmin(credentials.username, credentials.password);
        
        if (admin) {
            storage.saveAdmin(admin);
            onLogin(admin);
            notificationManager.show(`Welcome back to StudentVoice, ${admin.name}!`, 'success');
        } else {
            notificationManager.show('Invalid username or password. Please try again.', 'error');
        }
        
        setIsLoading(false);
    };
    
    return React.createElement('div', { className: 'flex-center', style: { minHeight: '80vh' } },
        React.createElement('div', { 
            className: 'card p-8 card-glow', 
            style: { maxWidth: '480px', width: '100%' } 
        },
            React.createElement('div', { className: 'text-center mb-8' },
                React.createElement('div', { 
                    className: 'flex-center mb-4',
                    style: { 
                        width: '80px', 
                        height: '80px', 
                        borderRadius: '50%',
                        background: 'var(--gradient-secondary)',
                        margin: '0 auto'
                    } 
                },
                    React.createElement('i', { 
                        className: 'fas fa-lock',
                        style: { fontSize: '2rem', color: 'white' }
                    })
                ),
                React.createElement('h1', { 
                    style: { 
                        fontSize: '2.5rem', 
                        fontWeight: '800', 
                        marginBottom: '0.5rem',
                        background: 'var(--gradient-secondary)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    } 
                }, 'StudentVoice Admin'),
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem'
                    } 
                }, 'Access the administration dashboard to listen to student voices')
            ),
            
            React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' },
                        React.createElement('i', { className: 'fas fa-user', style: { marginRight: '0.5rem' } }),
                        'Username'
                    ),
                    React.createElement('input', {
                        type: 'text',
                        value: credentials.username,
                        onChange: (e) => setCredentials(prev => ({ ...prev, username: e.target.value })),
                        className: 'form-input',
                        placeholder: 'Enter your username',
                        required: true,
                        autoComplete: 'username'
                    })
                ),
                
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' },
                        React.createElement('i', { className: 'fas fa-key', style: { marginRight: '0.5rem' } }),
                        'Password'
                    ),
                    React.createElement('input', {
                        type: 'password',
                        value: credentials.password,
                        onChange: (e) => setCredentials(prev => ({ ...prev, password: e.target.value })),
                        className: 'form-input',
                        placeholder: 'Enter your password',
                        required: true,
                        autoComplete: 'current-password'
                    })
                ),
                
                React.createElement('div', { className: 'flex gap-4' },
                    React.createElement('button', {
                        type: 'submit',
                        className: 'btn btn-primary btn-lg',
                        style: { flex: 1 },
                        disabled: isLoading
                    }, 
                        isLoading ? 
                            React.createElement(React.Fragment, null,
                                React.createElement('div', { 
                                    className: 'spinner',
                                    style: { 
                                        width: '18px', 
                                        height: '18px', 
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
                                'Sign In'
                            )
                    ),
                    
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-secondary btn-lg',
                        onClick: onBack,
                        style: { flex: 1 }
                    }, 
                        React.createElement('i', { className: 'fas fa-arrow-left', style: { marginRight: '0.5rem' } }),
                        'Back'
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
                    React.createElement('i', { className: 'fas fa-info-circle', style: { marginRight: '0.5rem' } }),
                    'Demo Credentials:'
                ),
                React.createElement('div', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                    } 
                },
                    mockData.admins.map(admin => 
                        React.createElement('div', { 
                            key: admin.username,
                            style: { 
                                padding: '0.75rem',
                                background: 'var(--bg-primary)',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)'
                            }
                        },
                            React.createElement('div', { style: { fontWeight: '600' } },
                                `${admin.name} (${admin.role})`
                            ),
                            React.createElement('div', { style: { fontSize: '0.8rem', color: 'var(--text-muted)' } },
                                `Username: ${admin.username} | Password: ${admin.password}`
                            )
                        )
                    )
                )
            )
        )
    );
}