// Enhanced Data Storage
const storage = {
    getStudentId() {
        return localStorage.getItem('anomsender_student_id');
    },
    
    saveStudentId(studentId) {
        localStorage.setItem('anomsender_student_id', studentId);
    },
    
    removeStudentId() {
        localStorage.removeItem('anomsender_student_id');
    },
    
    getAdmin() {
        const saved = localStorage.getItem('anomsender_admin');
        return saved ? JSON.parse(saved) : null;
    },
    
    saveAdmin(admin) {
        if (admin) {
            localStorage.setItem('anomsender_admin', JSON.stringify(admin));
        } else {
            localStorage.removeItem('anomsender_admin');
        }
    },
    
    getTheme() {
        return localStorage.getItem('anomsender_theme') || 'light';
    },
    
    saveTheme(theme) {
        localStorage.setItem('anomsender_theme', theme);
    }
};