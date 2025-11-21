// Enhanced Main App Component with proper state management
function App() {
    const [currentPage, setCurrentPage] = React.useState('home');
    const [suggestions, setSuggestions] = React.useState([]);
    const [studentId, setStudentId] = React.useState(null);
    const [admin, setAdmin] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    
    // Load initial data
    React.useEffect(() => {
        const initApp = async () => {
            try {
                themeManager.init();
                
                // Load student ID if exists
                const savedStudentId = storage.getStudentId();
                if (savedStudentId && utils.validateStudentId(savedStudentId)) {
                    setStudentId(savedStudentId);
                }
                
                // Load admin if exists
                const savedAdmin = storage.getAdmin();
                if (savedAdmin) {
                    setAdmin(savedAdmin);
                    setCurrentPage('admin-dashboard');
                }
                
                // Load suggestions
                await loadSuggestions();
                setLoading(false);
            } catch (err) {
                console.error('Error initializing app:', err);
                setError('Failed to initialize application');
                setLoading(false);
            }
        };
        
        initApp();
    }, []);
    
    const loadSuggestions = async () => {
        try {
            const data = await databaseService.getSuggestions();
            setSuggestions(data);
            setError(null);
        } catch (err) {
            console.error('Error loading suggestions:', err);
            setError('Failed to load suggestions');
        }
    };
    
    const handleSuggestionSubmit = async (suggestionData) => {
        try {
            // Check daily limit for students
            if (studentId) {
                const todaysSuggestions = await databaseService.getTodaysStudentSuggestions(studentId);
                if (todaysSuggestions.length >= 2) {
                    notificationManager.show('You have reached your daily limit of 2 suggestions. Please try again tomorrow.', 'error');
                    return;
                }
            }

            const newSuggestion = await databaseService.addSuggestion(suggestionData);
            setSuggestions(prev => [newSuggestion, ...prev]);
            notificationManager.show('Suggestion submitted successfully! Thank you for your feedback.', 'success');
        } catch (err) {
            console.error('Error submitting suggestion:', err);
            notificationManager.show('Failed to submit suggestion. Please try again.', 'error');
        }
    };
    
    const handleUpvote = async (suggestionId, studentId) => {
        try {
            const updated = await databaseService.upvoteSuggestion(suggestionId, studentId);
            setSuggestions(prev => prev.map(s => 
                s.id === suggestionId ? updated : s
            ));
        } catch (error) {
            if (error.message === 'Already upvoted') {
                notificationManager.show('You have already upvoted this suggestion!', 'warning');
            } else {
                notificationManager.show('Error upvoting suggestion. Please try again.', 'error');
            }
            throw error; // Re-throw to let component handle it
        }
    };

    const handleDeleteSuggestion = async (suggestionId) => {
        try {
            // Call Supabase to delete the suggestion
            await databaseService.deleteSuggestion(suggestionId);
            
            // Update local state by removing the deleted suggestion
            setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
            
            return true; // Success
        } catch (error) {
            console.error('Error deleting suggestion:', error);
            throw error; // Re-throw to let component handle the error
        }
    };
    
    const handleStudentLogin = (id) => {
        setStudentId(id);
        setCurrentPage('student-dashboard');
        notificationManager.show(`Welcome back, Student ${id}!`, 'success');
    };
    
    const handleStudentLogout = () => {
        setStudentId(null);
        storage.removeStudentId();
        setCurrentPage('home');
        notificationManager.show('Logged out successfully', 'success');
    };
    
    const handleAdminLogin = (adminData) => {
        setAdmin(adminData);
        setCurrentPage('admin-dashboard');
        notificationManager.show(`Welcome back, ${adminData.name}!`, 'success');
    };
    
    const handleAdminLogout = () => {
        setAdmin(null);
        storage.saveAdmin(null);
        setCurrentPage('home');
        notificationManager.show('Admin logged out successfully', 'success');
    };
    
    const updateSuggestionStatus = async (id, status) => {
        try {
            const updated = await databaseService.updateSuggestion(id, { status });
            if (updated) {
                setSuggestions(prev => prev.map(s => 
                    s.id === id ? { ...s, status } : s
                ));
                notificationManager.show(`Status updated to ${status.replace('-', ' ')}`, 'success');
            }
        } catch (err) {
            console.error('Error updating suggestion status:', err);
            notificationManager.show('Failed to update suggestion status', 'error');
        }
    };
    
    const addAdminResponse = async (id, response) => {
        try {
            const updated = await databaseService.updateSuggestion(id, { admin_response: response });
            if (updated) {
                setSuggestions(prev => prev.map(s =>
                    s.id === id ? { ...s, admin_response: response } : s
                ));
                notificationManager.show('Response added successfully!', 'success');
            }
        } catch (err) {
            console.error('Error adding admin response:', err);
            notificationManager.show('Failed to add response', 'error');
        }
    };

    const addAdminNote = async (id, note, adminUsername) => {
        try {
            const updated = await databaseService.updateSuggestion(id, { 
                admin_notes: note,
                admin_notes_author: adminUsername 
            });
            if (updated) {
                setSuggestions(prev => prev.map(s =>
                    s.id === id ? { ...s, admin_notes: note, admin_notes_author: adminUsername } : s
                ));
                notificationManager.show('Note added successfully!', 'success');
            }
        } catch (err) {
            console.error('Error adding admin note:', err);
            notificationManager.show('Failed to add note', 'error');
        }
    };
    
    const handleThemeToggle = () => {
        // Theme is handled in the Header component
    };

    const refreshSuggestions = async () => {
        setLoading(true);
        await loadSuggestions();
        setLoading(false);
        notificationManager.show('Suggestions refreshed!', 'success');
    };
    
    if (loading) {
        return React.createElement('div', { className: 'flex-center', style: { minHeight: '100vh' } },
            React.createElement('div', { className: 'text-center' },
                React.createElement('div', { 
                    className: 'spinner spinner-double',
                    style: { 
                        width: '60px', 
                        height: '60px', 
                        border: '3px solid transparent', 
                        borderTop: '3px solid var(--primary-500)',
                        borderRight: '3px solid var(--primary-500)',
                        borderRadius: '50%',
                        margin: '0 auto 2rem'
                    } 
                }),
                React.createElement('h2', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        marginBottom: '1rem',
                        fontSize: '1.75rem',
                        fontWeight: '700'
                    } 
                }, 'Loading StudentVoice'),
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-muted)',
                        maxWidth: '300px',
                        margin: '0 auto',
                        fontSize: '1rem'
                    } 
                }, 'Preparing your secure feedback platform...')
            )
        );
    }

    if (error) {
        return React.createElement('div', { className: 'flex-center', style: { minHeight: '100vh' } },
            React.createElement('div', { className: 'text-center' },
                React.createElement('i', { 
                    className: 'fas fa-exclamation-triangle',
                    style: { fontSize: '4rem', color: 'var(--error-500)', marginBottom: '1.5rem' }
                }),
                React.createElement('h2', { 
                    style: { 
                        marginBottom: '1rem',
                        fontSize: '1.75rem',
                        color: 'var(--text-primary)'
                    } 
                }, 'Application Error'),
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        marginBottom: '2rem',
                        maxWidth: '400px'
                    } 
                }, error),
                React.createElement('div', { className: 'flex gap-4 justify-center' },
                    React.createElement('button', {
                        className: 'btn btn-primary',
                        onClick: () => window.location.reload()
                    }, 
                        React.createElement('i', { className: 'fas fa-redo', style: { marginRight: '0.5rem' } }),
                        'Reload Page'
                    ),
                    React.createElement('button', {
                        className: 'btn btn-secondary',
                        onClick: () => setCurrentPage('home')
                    }, 
                        React.createElement('i', { className: 'fas fa-home', style: { marginRight: '0.5rem' } }),
                        'Go Home'
                    )
                )
            )
        );
    }
    
    let content;
    switch (currentPage) {
        case 'home':
            content = React.createElement(HomePage, {
                studentId: studentId,
                onPageChange: setCurrentPage,
                onSuggestionSubmit: handleSuggestionSubmit,
                onUpvote: handleUpvote,
                onDeleteSuggestion: handleDeleteSuggestion,
                suggestions: suggestions,
                onRefresh: refreshSuggestions
            });
            break;
            
        case 'student-login':
            content = React.createElement(StudentLogin, {
                onLogin: handleStudentLogin,
                onBack: () => setCurrentPage('home')
            });
            break;
            
        case 'student-dashboard':
            content = React.createElement(StudentDashboard, {
                studentId: studentId,
                suggestions: suggestions,
                onPageChange: setCurrentPage,
                onUpvote: handleUpvote,
                onDeleteSuggestion: handleDeleteSuggestion,
                onRefresh: refreshSuggestions
            });
            break;
            
        case 'submit-suggestion':
            content = React.createElement(SuggestionForm, {
                studentId: studentId,
                onSubmit: handleSuggestionSubmit,
                onBack: () => setCurrentPage(studentId ? 'student-dashboard' : 'home')
            });
            break;
            
        case 'admin-login':
            content = React.createElement(AdminLogin, {
                onLogin: handleAdminLogin,
                onBack: () => setCurrentPage('home')
            });
            break;
            
        case 'admin-dashboard':
            content = React.createElement(AdminDashboard, {
                admin: admin,
                onLogout: handleAdminLogout,
                suggestions: suggestions,
                onUpdateStatus: updateSuggestionStatus,
                onAddResponse: addAdminResponse,
                onAddNote: addAdminNote,
                onDeleteSuggestion: handleDeleteSuggestion,
                onRefresh: refreshSuggestions
            });
            break;
            
        default:
            content = React.createElement('div', { className: 'flex-center', style: { minHeight: '50vh' } },
                React.createElement('div', { className: 'text-center' },
                    React.createElement('i', { 
                        className: 'fas fa-exclamation-triangle',
                        style: { fontSize: '4rem', color: 'var(--warning-500)', marginBottom: '1.5rem' }
                    }),
                    React.createElement('h2', { 
                        style: { 
                            marginBottom: '1rem',
                            fontSize: '2rem',
                            color: 'var(--text-primary)'
                        } 
                    }, 'Page Not Found'),
                    React.createElement('p', { 
                        style: { 
                            color: 'var(--text-secondary)',
                            marginBottom: '2rem',
                            fontSize: '1.1rem'
                        } 
                    }, 'The page you are looking for does not exist or has been moved.'),
                    React.createElement('button', {
                        className: 'btn btn-primary btn-lg hover-lift',
                        onClick: () => setCurrentPage('home')
                    }, 
                        React.createElement('i', { className: 'fas fa-home', style: { marginRight: '0.5rem' } }),
                        'Go to Homepage'
                    )
                )
            );
    }
    
    return React.createElement('div', { className: 'main-layout' },
        React.createElement(Header, {
            currentPage: currentPage,
            onPageChange: setCurrentPage,
            onThemeToggle: handleThemeToggle,
            studentId: studentId,
            admin: admin,
            onLogout: studentId ? handleStudentLogout : handleAdminLogout,
            onRefresh: refreshSuggestions
        }),
        
        React.createElement('main', { className: 'content-area' }, content)
    );
}