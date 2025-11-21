// Enhanced Supabase Configuration
const SUPABASE_CONFIG = {
    url: 'https://ivsskimwwwvhmhlabqya.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml2c3NraW13d3d2aG1obGFicXlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5NDgyODIsImV4cCI6MjA3ODUyNDI4Mn0.AfRS0ZZENJUUjHXSXq6X0j-FF9ViVMjv2a0ZNoq7oSk'
};

// Initialize Supabase client
let supabase = null;

// Initialize Supabase when the script loads
try {
    // Create Supabase client directly
    supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    console.log('Supabase client initialized successfully');
} catch (error) {
    console.error('Failed to initialize Supabase:', error);
}

// Enhanced Predefined Student IDs
const validStudentIds = [
    'STU-2024-001',
    'STU-2024-002', 
    'STU-2024-003',
    'STU-2024-004',
    'STU-2024-005',
    'STU-2024-006',
    'STU-2024-007',
    'STU-2024-008'
];

// Enhanced Utility Functions
const utils = {
    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    getCategoryColor(category) {
        const colors = {
            facilities: '#667eea',
            academics: '#4facfe',
            events: '#43e97b',
            safety: '#fa709a',
            wellness: '#a8edea',
            cafeteria: '#fed6e3',
            general: 'var(--text-muted)'
        };
        return colors[category] || colors.general;
    },
    
    getStatusColor(status) {
        const colors = {
            pending: '#f59e0b',
            'in-progress': '#667eea',
            completed: '#10b981'
        };
        return colors[status] || colors.pending;
    },
    
    validateStudentId(studentId) {
        return validStudentIds.includes(studentId);
    },
    
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }
};

// Enhanced Theme Management
const themeManager = {
    init() {
        const theme = storage.getTheme();
        document.body.className = theme === 'dark' ? 'dark-theme' : 'light-theme';
        this.updateThemeIcon(theme);
    },
    
    toggle() {
        const isDark = document.body.className === 'dark-theme';
        const newTheme = isDark ? 'light' : 'dark';
        document.body.className = isDark ? 'light-theme' : 'dark-theme';
        storage.saveTheme(newTheme);
        this.updateThemeIcon(newTheme);
        return newTheme;
    },
    
    updateThemeIcon(theme) {
        return theme === 'dark' ? '☀️' : '🌙';
    }
};