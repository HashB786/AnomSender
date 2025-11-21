// Enhanced Header Component
function Header({ currentPage, onPageChange, onThemeToggle, studentId, admin, onLogout }) {
    const [themeIcon, setThemeIcon] = React.useState('🌙');
    
    React.useEffect(() => {
        setThemeIcon(themeManager.updateThemeIcon(storage.getTheme()));
    }, []);
    
    const handleThemeToggle = () => {
        const newTheme = themeManager.toggle();
        setThemeIcon(themeManager.updateThemeIcon(newTheme));
        onThemeToggle();
    };
    
    return React.createElement('header', { className: 'slide-in-left backdrop-glass' },
        React.createElement('div', { className: 'container flex-between' },
            React.createElement('div', { className: 'flex gap-6 items-center' },
                React.createElement('h1', { 
                    className: 'logo hover-lift',
                    onClick: () => onPageChange('home'),
                    style: { 
                        cursor: 'pointer', 
                        userSelect: 'none',
                        fontSize: '1.75rem'
                    }
                }, 'StudentVoice'),
                React.createElement('nav', { className: 'flex gap-4', style: { display: window.innerWidth > 768 ? 'flex' : 'none' } },
                    React.createElement('button', {
                        className: `btn btn-secondary btn-sm ${currentPage === 'home' ? 'active' : ''}`,
                        onClick: () => onPageChange('home')
                    }, 'Home'),
                    studentId && React.createElement('button', {
                        className: `btn btn-secondary btn-sm ${currentPage === 'student-dashboard' ? 'active' : ''}`,
                        onClick: () => onPageChange('student-dashboard')
                    }, 'My Dashboard'),
                    admin && React.createElement('button', {
                        className: `btn btn-secondary btn-sm ${currentPage === 'admin-dashboard' ? 'active' : ''}`,
                        onClick: () => onPageChange('admin-dashboard')
                    }, 'Admin Panel')
                )
            ),
            
            React.createElement('div', { className: 'flex gap-4 items-center' },
                studentId && 
                    React.createElement('div', { 
                        className: 'badge badge-primary',
                        style: { 
                            fontSize: '0.7rem',
                            padding: '0.4rem 0.75rem'
                        }
                    }, 
                        React.createElement('i', { className: 'fas fa-user-graduate', style: { marginRight: '0.25rem' } }),
                        ` ${studentId}`
                    ),
                    
                !admin ? 
                    React.createElement('button', {
                        className: 'btn btn-secondary btn-sm hover-lift',
                        onClick: () => onPageChange('admin-login')
                    }, 
                        React.createElement('i', { className: 'fas fa-lock', style: { marginRight: '0.25rem' } }),
                        'Admin'
                    )
                : 
                    React.createElement('button', {
                        className: 'btn btn-secondary btn-sm hover-lift',
                        onClick: onLogout
                    }, 'Logout'),
                
                React.createElement('button', {
                    onClick: handleThemeToggle,
                    className: 'btn btn-secondary btn-sm hover-lift',
                    style: { 
                        padding: '0.5rem', 
                        borderRadius: '50%', 
                        minWidth: '40px',
                        minHeight: '40px'
                    },
                    title: 'Toggle theme'
                }, themeIcon)
            )
        )
    );
}