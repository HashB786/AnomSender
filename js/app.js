// Main App Entry Point
document.addEventListener('DOMContentLoaded', function() {
    // Render the app
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(React.createElement(App));
    
    console.log('StudentVoice App initialized successfully!');
    console.log('Features:', {
        studentLogin: 'Available',
        anonymousSuggestions: 'Available', 
        adminDashboard: 'Available',
        themeSwitching: 'Available',
        notifications: 'Available',
        deleteSuggestions: 'Available for both admin and students'
    });
});