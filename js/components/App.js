// Main App Component
function App() {
    const [currentPage, setCurrentPage] = React.useState('home');
    const [suggestions, setSuggestions] = React.useState([]);
    const [studentId, setStudentId] = React.useState(null);
    const [admin, setAdmin] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    
    // Load initial data
    React.useEffect(() => {
        const initApp = async () => {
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
        };
        
        initApp();
    }, []);
    
    const loadSuggestions = async () => {
        const data = await databaseService.getSuggestions();
        setSuggestions(data);
    };
    
    const handleSuggestionSubmit = async (suggestionData) => {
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
        }
    };

    const handleDeleteSuggestion = async (suggestionId) => {
        try {
            await databaseService.deleteSuggestion(suggestionId);
            setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
            notificationManager.show('Suggestion deleted successfully!', 'success');
        } catch (error) {
            notificationManager.show('Error deleting suggestion. Please try again.', 'error');
        }
    };
    
    const handleStudentLogin = (id) => {
        setStudentId(id);
        setCurrentPage('student-dashboard');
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
    };
    
    const handleAdminLogout = () => {
        setAdmin(null);
        storage.saveAdmin(null);
        setCurrentPage('home');
        notificationManager.show('Admin logged out successfully', 'success');
    };
    
    const updateSuggestionStatus = async (id, status) => {
        const updated = await databaseService.updateSuggestion(id, { status });
        if (updated) {
            setSuggestions(prev => prev.map(s => 
                s.id === id ? { ...s, status } : s
            ));
            notificationManager.show(`Status updated to ${status.replace('-', ' ')}`, 'success');
        }
    };
    
    const addAdminResponse = async (id, response) => {
        const updated = await databaseService.updateSuggestion(id, { admin_response: response });
        if (updated) {
            setSuggestions(prev => prev.map(s =>
                s.id === id ? { ...s, admin_response: response } : s
            ));
        }
    };

    const addAdminNote = async (id, note, adminUsername) => {
        const updated = await databaseService.updateSuggestion(id, { 
            admin_notes: note,
            admin_notes_author: adminUsername 
        });
        if (updated) {
            setSuggestions(prev => prev.map(s =>
                s.id === id ? { ...s, admin_notes: note, admin_notes_author: adminUsername } : s
            ));
        }
    };
    
    const handleThemeToggle = () => {
        // Theme is handled in the Header component
    };
    
    if (loading) {
        return React.createElement('div', { className: 'flex-center', style: { minHeight: '100vh' } },
            React.createElement('div', { className: 'text-center' },
                React.createElement('div', { 
                    className: 'spinner',
                    style: { 
                        width: '60px', 
                        height: '60px', 
                        border: '4px solid var(--border-color)', 
                        borderTop: '4px solid var(--primary-500)', 
                        borderRadius: '50%',
                        margin: '0 auto 2rem'
                    } 
                }),
                React.createElement('h2', { 
                    style: { 
                        color: 'var(--text-secondary)',
                        marginBottom: '1rem'
                    } 
                }, 'Loading StudentVoice'),
                React.createElement('p', { 
                    style: { 
                        color: 'var(--text-muted)',
                        maxWidth: '300px',
                        margin: '0 auto'
                    } 
                }, 'Preparing your secure feedback platform...')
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
                suggestions: suggestions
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
                onUpvote: handleUpvote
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
                onDeleteSuggestion: handleDeleteSuggestion
            });
            break;
            
        default:
            content = React.createElement('div', { className: 'flex-center', style: { minHeight: '50vh' } },
                React.createElement('div', { className: 'text-center' },
                    React.createElement('i', { 
                        className: 'fas fa-exclamation-triangle',
                        style: { fontSize: '4rem', color: 'var(--warning-500)', marginBottom: '1rem' }
                    }),
                    React.createElement('h2', { 
                        style: { 
                            marginBottom: '1rem',
                            fontSize: '2rem'
                        } 
                    }, 'Page not found'),
                    React.createElement('p', { 
                        style: { 
                            color: 'var(--text-secondary)',
                            marginBottom: '2rem'
                        } 
                    }, 'The page you are looking for does not exist.'),
                    React.createElement('button', {
                        className: 'btn btn-primary btn-lg',
                        onClick: () => setCurrentPage('home')
                    }, 
                        React.createElement('i', { className: 'fas fa-home', style: { marginRight: '0.5rem' } }),
                        'Go Home'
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
            onLogout: studentId ? handleStudentLogout : handleAdminLogout
        }),
        
        React.createElement('main', { className: 'content-area' }, content)
    );
}