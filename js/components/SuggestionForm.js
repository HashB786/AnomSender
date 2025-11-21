// Enhanced Suggestion Form Component
function SuggestionForm({ studentId, onSubmit, onBack }) {
    const [formData, setFormData] = React.useState({
        content: '',
        category: 'general',
        visibility: studentId ? 'private' : 'public',
        recipient: 'administration',
        urgent: false
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [charCount, setCharCount] = React.useState(0);
    const [todaysCount, setTodaysCount] = React.useState(0);
    
    // Check daily limit when component mounts
    React.useEffect(() => {
        const checkDailyLimit = async () => {
            if (studentId) {
                const todaysSuggestions = await databaseService.getTodaysStudentSuggestions(studentId);
                setTodaysCount(todaysSuggestions.length);
            }
        };
        
        checkDailyLimit();
    }, [studentId]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Check daily limit
        if (studentId && todaysCount >= 2) {
            notificationManager.show('You have reached your daily limit of 2 suggestions. Please try again tomorrow.', 'error');
            return;
        }
        
        if (!formData.content.trim()) {
            notificationManager.show('Please enter your suggestion', 'error');
            return;
        }
        
        if (formData.content.length < 10) {
            notificationManager.show('Please provide more details in your suggestion', 'warning');
            return;
        }
        
        setIsSubmitting(true);
        await onSubmit({
            ...formData,
            student_id: studentId || null
        });
        setIsSubmitting(false);
        onBack();
    };
    
    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
        
        if (field === 'content') {
            setCharCount(value.length);
        }
    };
    
    return React.createElement('div', { className: 'flex-center', style: { minHeight: '80vh', padding: '2rem 0' } },
        React.createElement('div', { 
            className: 'card p-8 card-glow backdrop-glass', 
            style: { maxWidth: '700px', width: '100%' } 
        },
            React.createElement('div', { className: 'text-center mb-8' },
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
                }, 'Share Your Voice'),
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem'
                    } 
                },
                    studentId ? 
                        React.createElement(React.Fragment, null,
                            React.createElement('i', { className: 'fas fa-user-graduate', style: { marginRight: '0.5rem' } }),
                            'Submitting as student: ' + studentId
                        )
                    : 
                        React.createElement(React.Fragment, null,
                            React.createElement('i', { className: 'fas fa-user-secret', style: { marginRight: '0.5rem' } }),
                            'Submitting anonymously - Your voice matters!'
                        )
                ),

                // Enhanced Daily Limit Display
                studentId && todaysCount > 0 && 
                    React.createElement('div', { 
                        className: 'badge',
                        style: { 
                            marginTop: '0.5rem',
                            background: todaysCount >= 2 ? 'var(--gradient-error)' : 'var(--gradient-warning)',
                            color: 'white'
                        }
                    },
                        React.createElement('i', { className: 'fas fa-info-circle', style: { marginRight: '0.5rem' } }),
                        'Daily suggestions: ' + todaysCount + '/2'
                    )
            ),
            
            React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' },
                        React.createElement('i', { className: 'fas fa-edit', style: { marginRight: '0.5rem' } }),
                        'Your Suggestion'
                    ),
                    React.createElement('textarea', {
                        value: formData.content,
                        onChange: (e) => handleChange('content', e.target.value),
                        className: 'form-textarea',
                        placeholder: 'What would you like to suggest or improve? Be as detailed as possible...',
                        required: true,
                        rows: 6,
                        maxLength: 1000,
                        disabled: studentId && todaysCount >= 2
                    }),
                    React.createElement('div', { 
                        style: { 
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '0.5rem',
                            fontSize: '0.875rem',
                            color: charCount > 800 ? 'var(--error-500)' : 
                                   charCount > 500 ? 'var(--warning-500)' : 'var(--text-muted)'
                        } 
                    },
                        React.createElement('span', null,
                            charCount + '/1000 characters'
                        ),
                        charCount < 10 && 
                            React.createElement('span', { style: { color: 'var(--error-500)' } },
                                'Please provide more details'
                            )
                    )
                ),
                
                React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' } },
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' },
                            React.createElement('i', { className: 'fas fa-tag', style: { marginRight: '0.5rem' } }),
                            'Category'
                        ),
                        React.createElement('select', {
                            value: formData.category,
                            onChange: (e) => handleChange('category', e.target.value),
                            className: 'form-select',
                            disabled: studentId && todaysCount >= 2
                        },
                            React.createElement('option', { value: 'general' }, '💡 General'),
                            React.createElement('option', { value: 'facilities' }, '🏢 Facilities'),
                            React.createElement('option', { value: 'academics' }, '🎓 Academics'),
                            React.createElement('option', { value: 'events' }, '📅 Events'),
                            React.createElement('option', { value: 'safety' }, '🛡️ Safety'),
                            React.createElement('option', { value: 'cafeteria' }, '🍽️ Cafeteria'),
                            React.createElement('option', { value: 'wellness' }, '❤️ Wellness')
                        )
                    ),
                    
                    React.createElement('div', { className: 'form-group' },
                        React.createElement('label', { className: 'form-label' },
                            React.createElement('i', { className: 'fas fa-paper-plane', style: { marginRight: '0.5rem' } }),
                            'Send To'
                        ),
                        React.createElement('select', {
                            value: formData.recipient,
                            onChange: (e) => handleChange('recipient', e.target.value),
                            className: 'form-select',
                            disabled: studentId && todaysCount >= 2
                        },
                            React.createElement('option', { value: 'administration' }, '👨‍💼 Administration'),
                            React.createElement('option', { value: 'principal' }, '👑 Principal'),
                            React.createElement('option', { value: 'psychologist' }, '🧠 Psychologist'),
                            React.createElement('option', { value: 'teachers' }, '👩‍🏫 Teachers'),
                            React.createElement('option', { value: 'facilities' }, '🔧 Facilities Team')
                        )
                    )
                ),
                
                studentId && React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { className: 'form-label' },
                        React.createElement('i', { className: 'fas fa-eye', style: { marginRight: '0.5rem' } }),
                        'Visibility'
                    ),
                    React.createElement('select', {
                        value: formData.visibility,
                        onChange: (e) => handleChange('visibility', e.target.value),
                        className: 'form-select',
                        disabled: studentId && todaysCount >= 2
                    },
                        React.createElement('option', { value: 'private' }, '🔒 Private (Only you and admin can see)'),
                        React.createElement('option', { value: 'public' }, '🌍 Public (Visible to everyone)')
                    )
                ),
                
                React.createElement('div', { className: 'form-group' },
                    React.createElement('label', { 
                        style: { 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.75rem', 
                            cursor: studentId && todaysCount >= 2 ? 'not-allowed' : 'pointer',
                            padding: '1rem',
                            background: formData.urgent ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-secondary)',
                            border: '2px solid ' + (formData.urgent ? 'var(--error-500)' : 'var(--border-color)'),
                            borderRadius: 'var(--radius-lg)',
                            transition: 'var(--transition)',
                            opacity: studentId && todaysCount >= 2 ? 0.6 : 1
                        }
                    },
                        React.createElement('input', {
                            type: 'checkbox',
                            checked: formData.urgent,
                            onChange: (e) => handleChange('urgent', e.target.checked),
                            style: { 
                                width: '1.5rem', 
                                height: '1.5rem',
                                accentColor: 'var(--error-500)'
                            },
                            disabled: studentId && todaysCount >= 2
                        }),
                        React.createElement('div', null,
                            React.createElement('div', { style: { fontWeight: 700, color: formData.urgent ? 'var(--error-500)' : 'var(--text-primary)' } },
                                React.createElement('i', { className: 'fas fa-exclamation-triangle', style: { marginRight: '0.5rem' } }),
                                'Mark as Urgent'
                            ),
                            React.createElement('div', { style: { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' } },
                                'For time-sensitive or critical issues that need immediate attention'
                            )
                        )
                    )
                ),

                // Enhanced Daily Limit Warning
                studentId && todaysCount >= 2 && 
                    React.createElement('div', { 
                        className: 'notification notification-warning',
                        style: { 
                            position: 'relative',
                            marginBottom: '1.5rem'
                        }
                    },
                        React.createElement('i', { className: 'fas fa-exclamation-triangle' }),
                        'You have reached your daily limit of 2 suggestions. Please try again tomorrow.'
                    ),
                
                React.createElement('div', { className: 'flex gap-4' },
                    React.createElement('button', {
                        type: 'submit',
                        className: 'btn btn-primary btn-lg hover-lift',
                        style: { flex: 1 },
                        disabled: isSubmitting || formData.content.length < 10 || (studentId && todaysCount >= 2)
                    }, 
                        isSubmitting ? 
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
                                'Submitting...'
                            )
                        : 
                            React.createElement(React.Fragment, null,
                                React.createElement('i', { className: 'fas fa-paper-plane', style: { marginRight: '0.5rem' } }),
                                studentId && todaysCount >= 2 ? 'Daily Limit Reached' : 'Share Your Voice'
                            )
                    ),
                    
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-secondary btn-lg hover-lift',
                        onClick: onBack,
                        style: { flex: 1 }
                    }, 
                        React.createElement('i', { className: 'fas fa-times', style: { marginRight: '0.5rem' } }),
                        'Cancel'
                    )
                )
            )
        )
    );
}