// Admin Dashboard Component
function AdminDashboard({ admin, onLogout, suggestions, onUpdateStatus, onAddResponse, onAddNote, onDeleteSuggestion }) {
    const [activeTab, setActiveTab] = React.useState('all');
    const [selectedSuggestion, setSelectedSuggestion] = React.useState(null);
    const [responseText, setResponseText] = React.useState('');
    const [noteText, setNoteText] = React.useState('');
    const [showResponseForm, setShowResponseForm] = React.useState(false);
    const [showNoteForm, setShowNoteForm] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [sortOrder, setSortOrder] = React.useState('newest'); // 'newest', 'oldest', 'popular'
    
    // Update selected suggestion when suggestions change
    React.useEffect(() => {
        if (selectedSuggestion) {
            const updated = suggestions.find(s => s.id === selectedSuggestion.id);
            if (updated) {
                setSelectedSuggestion(updated);
            }
        }
    }, [suggestions]);
    
    // Sort suggestions based on sort order
    const getSortedSuggestions = (suggestionsList) => {
        let sorted = [...suggestionsList];
        
        switch (sortOrder) {
            case 'popular':
                return sorted.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
            case 'oldest':
                return sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
            case 'newest':
            default:
                return sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        }
    };
    
    const filteredSuggestions = getSortedSuggestions(suggestions.filter(s => {
        if (activeTab === 'all') return true;
        if (activeTab === 'urgent') return s.urgent;
        if (activeTab === 'private') return s.visibility === 'private';
        if (activeTab === 'with-responses') return s.admin_response;
        return s.status === activeTab;
    }).filter(s => 
        s.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase())
    ));
    
    const stats = {
        total: suggestions.length,
        pending: suggestions.filter(s => s.status === 'pending').length,
        inProgress: suggestions.filter(s => s.status === 'in-progress').length,
        completed: suggestions.filter(s => s.status === 'completed').length,
        urgent: suggestions.filter(s => s.urgent).length,
        private: suggestions.filter(s => s.visibility === 'private').length,
        withResponses: suggestions.filter(s => s.admin_response).length
    };
    
    const tabs = [
        { id: 'all', label: 'All', count: stats.total, icon: 'fas fa-list' },
        { id: 'pending', label: 'Pending', count: stats.pending, icon: 'fas fa-clock' },
        { id: 'in-progress', label: 'In Progress', count: stats.inProgress, icon: 'fas fa-sync' },
        { id: 'completed', label: 'Completed', count: stats.completed, icon: 'fas fa-check' },
        { id: 'urgent', label: 'Urgent', count: stats.urgent, icon: 'fas fa-exclamation-triangle' },
        { id: 'private', label: 'Private', count: stats.private, icon: 'fas fa-lock' },
        { id: 'with-responses', label: 'With Responses', count: stats.withResponses, icon: 'fas fa-reply' }
    ];
    
    const handleResponseSubmit = async () => {
        if (responseText.trim() && selectedSuggestion) {
            await onAddResponse(selectedSuggestion.id, responseText);
            setResponseText('');
            setShowResponseForm(false);
            notificationManager.show('Response added successfully!', 'success');
        }
    };
    
    const handleNoteSubmit = async () => {
        if (noteText.trim() && selectedSuggestion) {
            await onAddNote(selectedSuggestion.id, noteText, admin.username);
            setNoteText('');
            setShowNoteForm(false);
            notificationManager.show('Note added successfully!', 'success');
        }
    };

    const handleDeleteSuggestion = async () => {
        if (selectedSuggestion && window.confirm('Are you sure you want to delete this suggestion? This action cannot be undone.')) {
            await onDeleteSuggestion(selectedSuggestion.id);
            setSelectedSuggestion(null);
        }
    };
    
    return React.createElement('div', { className: 'fade-in' },
        React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'admin-layout' },
                // Sidebar
                React.createElement('div', { className: 'admin-sidebar card-glow' },
                    React.createElement('div', { className: 'mb-8' },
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
                                className: 'fas fa-user-shield',
                                style: { fontSize: '2rem', color: 'white' }
                            })
                        ),
                        React.createElement('h2', { 
                            style: { 
                                fontSize: '1.5rem', 
                                fontWeight: '700', 
                                marginBottom: '0.5rem',
                                textAlign: 'center'
                            } 
                        }, 'Welcome, ' + admin.name),
                        React.createElement('p', { 
                            style: { 
                                color: 'var(--text-secondary)', 
                                fontSize: '0.9rem',
                                textAlign: 'center'
                            } 
                        },
                            React.createElement('i', { className: 'fas fa-user-tag', style: { marginRight: '0.5rem' } }),
                            'Role: ' + admin.role
                        )
                    ),
                    
                    React.createElement('div', { className: 'stats-grid', style: { gridTemplateColumns: '1fr', gap: '1rem' } },
                        [
                            { value: stats.total, label: 'Total', color: 'var(--primary-500)' },
                            { value: stats.pending, label: 'Pending', color: 'var(--warning-500)' },
                            { value: stats.urgent, label: 'Urgent', color: 'var(--error-500)' }
                        ].map((stat, index) =>
                            React.createElement('div', {
                                key: index,
                                className: 'stat-card',
                                style: { padding: '1.5rem' }
                            },
                                React.createElement('div', { 
                                    className: 'stat-number',
                                    style: { fontSize: '2.5rem', color: stat.color }
                                }, stat.value),
                                React.createElement('div', { 
                                    style: { 
                                        color: 'var(--text-secondary)', 
                                        fontSize: '0.9rem',
                                        fontWeight: '600'
                                    } 
                                }, stat.label)
                            )
                        )
                    ),
                    
                    React.createElement('button', { 
                        onClick: onLogout,
                        className: 'btn btn-secondary w-full mt-6'
                    }, 
                        React.createElement('i', { className: 'fas fa-sign-out-alt', style: { marginRight: '0.5rem' } }),
                        'Logout'
                    )
                ),
                
                // Main Content
                React.createElement('div', { className: 'admin-content card-glow' },
                    React.createElement('div', { className: 'flex-between mb-6 flex-wrap gap-4' },
                        React.createElement('h1', { 
                            style: { 
                                fontSize: '2rem', 
                                fontWeight: '800',
                                background: 'var(--gradient-secondary)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            } 
                        }, 'StudentVoice Admin'),
                        
                        React.createElement('div', { className: 'form-group', style: { margin: 0, minWidth: '250px' } },
                            React.createElement('input', {
                                type: 'text',
                                value: searchTerm,
                                onChange: (e) => setSearchTerm(e.target.value),
                                className: 'form-input',
                                placeholder: 'Search suggestions...',
                                style: { margin: 0 }
                            })
                        )
                    ),

                    // Sorting Controls
                    React.createElement('div', { className: 'flex gap-2 mb-4' },
                        React.createElement('button', {
                            className: 'btn btn-sm ' + (sortOrder === 'newest' ? 'btn-primary' : 'btn-secondary'),
                            onClick: () => setSortOrder('newest')
                        }, 'Newest'),
                        React.createElement('button', {
                            className: 'btn btn-sm ' + (sortOrder === 'oldest' ? 'btn-primary' : 'btn-secondary'),
                            onClick: () => setSortOrder('oldest')
                        }, 'Oldest'),
                        React.createElement('button', {
                            className: 'btn btn-sm ' + (sortOrder === 'popular' ? 'btn-primary' : 'btn-secondary'),
                            onClick: () => setSortOrder('popular')
                        }, 'Most Popular')
                    ),
                    
                    React.createElement('div', { className: 'tabs mb-8' },
                        tabs.map(tab =>
                            React.createElement('div', {
                                key: tab.id,
                                className: 'tab ' + (activeTab === tab.id ? 'active' : ''),
                                onClick: () => setActiveTab(tab.id)
                            }, 
                                React.createElement('i', { className: tab.icon, style: { marginRight: '0.5rem' } }),
                                tab.label + ' (' + tab.count + ')'
                            )
                        )
                    ),
                    
                    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', minHeight: '500px' } },
                        // Suggestions List
                        React.createElement('div', null,
                            React.createElement('h3', { 
                                style: { 
                                    marginBottom: '1.5rem', 
                                    fontSize: '1.5rem', 
                                    fontWeight: '600',
                                    color: 'var(--text-primary)'
                                } 
                            }, 
                                React.createElement('i', { className: 'fas fa-list', style: { marginRight: '0.5rem' } }),
                                'Suggestions (' + filteredSuggestions.length + ')'
                            ),
                            
                            React.createElement('div', { 
                                style: { 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    gap: '1rem', 
                                    maxHeight: '600px', 
                                    overflowY: 'auto',
                                    paddingRight: '0.5rem'
                                } 
                            },
                                filteredSuggestions.length > 0 ?
                                    filteredSuggestions.map(suggestion =>
                                        React.createElement('div', {
                                            key: suggestion.id,
                                            className: 'card p-4 card-hover ' + (selectedSuggestion && selectedSuggestion.id === suggestion.id ? 'selected' : ''),
                                            style: {
                                                border: selectedSuggestion && selectedSuggestion.id === suggestion.id ? 
                                                       '2px solid var(--primary-500)' : '1px solid var(--border-color)',
                                                cursor: 'pointer',
                                                transition: 'var(--transition)'
                                            },
                                            onClick: () => {
                                                setSelectedSuggestion(suggestion);
                                                setShowResponseForm(false);
                                                setShowNoteForm(false);
                                            }
                                        },
                                            React.createElement('div', { className: 'flex-between mb-3' },
                                                React.createElement('div', { className: 'flex gap-2 flex-wrap' },
                                                    React.createElement('span', { 
                                                        className: 'badge',
                                                        style: { 
                                                            background: utils.getStatusColor(suggestion.status),
                                                            color: 'white'
                                                        }
                                                    }, 
                                                        React.createElement('i', { 
                                                            className: 'fas fa-' + (suggestion.status === 'pending' ? 'clock' : 
                                                                      suggestion.status === 'in-progress' ? 'sync' : 'check'),
                                                            style: { marginRight: '0.25rem' }
                                                        }),
                                                        suggestion.status.replace('-', ' ')
                                                    ),
                                                    
                                                    suggestion.visibility === 'private' ? 
                                                        React.createElement('span', { className: 'badge badge-secondary' },
                                                            React.createElement('i', { className: 'fas fa-lock', style: { marginRight: '0.25rem' } }),
                                                            'Private'
                                                        )
                                                    : 
                                                        React.createElement('span', { className: 'badge badge-secondary' },
                                                            React.createElement('i', { className: 'fas fa-globe', style: { marginRight: '0.25rem' } }),
                                                            'Public'
                                                        ),
                                                    
                                                    suggestion.urgent && 
                                                        React.createElement('span', { className: 'badge badge-error' },
                                                            React.createElement('i', { className: 'fas fa-exclamation-triangle', style: { marginRight: '0.25rem' } }),
                                                            'Urgent'
                                                        )
                                                )
                                            ),
                                            
                                            React.createElement('p', { 
                                                style: { 
                                                    color: 'var(--text-primary)',
                                                    marginBottom: '1rem',
                                                    lineHeight: '1.5',
                                                    fontSize: '0.95rem'
                                                }
                                            }, utils.truncateText(suggestion.content, 120)),
                                            
                                            React.createElement('div', { className: 'flex-between' },
                                                React.createElement('div', { className: 'flex gap-2' },
                                                    React.createElement('span', { 
                                                        className: 'badge',
                                                        style: { 
                                                            background: utils.getCategoryColor(suggestion.category),
                                                            color: 'white'
                                                        }
                                                    }, suggestion.category)
                                                ),
                                                
                                                React.createElement('div', { 
                                                    style: { 
                                                        fontSize: '0.875rem', 
                                                        color: 'var(--text-muted)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '0.5rem'
                                                    } 
                                                },
                                                    React.createElement('i', { className: 'far fa-clock' }),
                                                    utils.formatDate(suggestion.created_at)
                                                )
                                            )
                                        )
                                    )
                                :
                                    React.createElement('div', { className: 'text-center p-8' },
                                        React.createElement('i', { 
                                            className: 'fas fa-search',
                                            style: { fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }
                                        }),
                                        React.createElement('h4', { 
                                            style: { 
                                                color: 'var(--text-secondary)', 
                                                marginBottom: '0.5rem' 
                                            } 
                                        }, 'No suggestions found'),
                                        React.createElement('p', { 
                                            style: { color: 'var(--text-muted)' } 
                                        }, searchTerm ? 
                                            'Try adjusting your search terms' : 
                                            'No ' + (activeTab !== 'all' ? activeTab + ' ' : '') + 'suggestions available'
                                        )
                                    )
                            )
                        ),
                        
                        // Suggestion Details & Actions
                        selectedSuggestion ? 
                            React.createElement('div', { className: 'card p-6' },
                                React.createElement('h3', { 
                                    style: { 
                                        marginBottom: '1.5rem', 
                                        fontSize: '1.5rem', 
                                        fontWeight: '600',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    } 
                                },
                                    React.createElement('i', { className: 'fas fa-file-alt' }),
                                    'Suggestion Details'
                                ),
                                
                                React.createElement('div', { style: { marginBottom: '2rem' } },
                                    React.createElement('p', { 
                                        style: { 
                                            color: 'var(--text-primary)',
                                            lineHeight: '1.6',
                                            marginBottom: '1.5rem',
                                            fontSize: '1.05rem',
                                            padding: '1rem',
                                            background: 'var(--bg-secondary)',
                                            borderRadius: 'var(--radius-lg)'
                                        }
                                    }, selectedSuggestion.content),
                                    
                                    React.createElement('div', { 
                                        style: { 
                                            display: 'grid', 
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '1rem',
                                            fontSize: '0.95rem'
                                        }
                                    },
                                        [
                                            { label: 'Category', value: selectedSuggestion.category, icon: 'fas fa-tag' },
                                            { label: 'Recipient', value: selectedSuggestion.recipient, icon: 'fas fa-paper-plane' },
                                            { label: 'Visibility', value: selectedSuggestion.visibility, icon: 'fas fa-eye' },
                                            { label: 'Status', value: selectedSuggestion.status, icon: 'fas fa-info-circle' },
                                            { label: 'Urgent', value: selectedSuggestion.urgent ? 'Yes' : 'No', icon: 'fas fa-exclamation-triangle' },
                                            { label: 'Upvotes', value: selectedSuggestion.upvotes || 0, icon: 'fas fa-arrow-up' }
                                        ].map((item, index) =>
                                            React.createElement('div', {
                                                key: index,
                                                style: { 
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.5rem',
                                                    padding: '0.75rem',
                                                    background: 'var(--bg-secondary)',
                                                    borderRadius: 'var(--radius-md)'
                                                }
                                            },
                                                React.createElement('i', { 
                                                    className: item.icon,
                                                    style: { 
                                                        color: item.label === 'Status' ? utils.getStatusColor(selectedSuggestion.status) :
                                                               item.label === 'Urgent' && selectedSuggestion.urgent ? 'var(--error-500)' : 'var(--primary-500)'
                                                    } 
                                                }),
                                                React.createElement('div', null,
                                                    React.createElement('div', { style: { fontSize: '0.8rem', color: 'var(--text-muted)' } }, item.label),
                                                    React.createElement('div', { style: { fontWeight: '600' } }, item.value)
                                                )
                                            )
                                        )
                                    )
                                ),
                                
                                // Status Actions
                                React.createElement('div', { style: { marginBottom: '2rem' } },
                                    React.createElement('h4', { 
                                        style: { 
                                            marginBottom: '1rem', 
                                            fontWeight: '600',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        } 
                                    },
                                        React.createElement('i', { className: 'fas fa-sync' }),
                                        'Update Status'
                                    ),
                                    React.createElement('div', { className: 'flex gap-2', style: { flexWrap: 'wrap' } },
                                        ['pending', 'in-progress', 'completed'].map(status =>
                                            React.createElement('button', {
                                                key: status,
                                                onClick: () => onUpdateStatus(selectedSuggestion.id, status),
                                                className: 'btn btn-sm ' + (selectedSuggestion.status === status ? 
                                                    (status === 'pending' ? 'btn-warning' : 
                                                     status === 'in-progress' ? 'btn-primary' : 'btn-success') : 'btn-secondary'),
                                                style: { textTransform: 'capitalize' }
                                            }, 
                                                React.createElement('i', { 
                                                    className: 'fas fa-' + (status === 'pending' ? 'clock' : 
                                                              status === 'in-progress' ? 'sync' : 'check'),
                                                    style: { marginRight: '0.5rem' } 
                                                }),
                                                status.replace('-', ' ')
                                            )
                                        )
                                    )
                                ),
                                
                                // Internal Notes (Only visible to the admin who created them)
                                React.createElement('div', { style: { marginBottom: '2rem' } },
                                    React.createElement('h4', { 
                                        style: { 
                                            marginBottom: '1rem', 
                                            fontWeight: '600',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        } 
                                    },
                                        React.createElement('i', { className: 'fas fa-sticky-note' }),
                                        'Private Notes'
                                    ),
                                    (selectedSuggestion.admin_notes_author === admin.username || !selectedSuggestion.admin_notes_author) ? 
                                        !showNoteForm ? 
                                            React.createElement('div', null,
                                                selectedSuggestion.admin_notes ? 
                                                    React.createElement('div', null,
                                                        React.createElement('p', { 
                                                            style: { 
                                                                color: 'var(--text-secondary)', 
                                                                marginBottom: '1rem',
                                                                padding: '1rem',
                                                                background: 'var(--bg-secondary)',
                                                                borderRadius: 'var(--radius-md)',
                                                                lineHeight: '1.5'
                                                            } 
                                                        }, selectedSuggestion.admin_notes),
                                                        React.createElement('button', {
                                                            onClick: () => {
                                                                setShowNoteForm(true);
                                                                setNoteText(selectedSuggestion.admin_notes || '');
                                                            },
                                                            className: 'btn btn-secondary btn-sm'
                                                        }, 
                                                            React.createElement('i', { className: 'fas fa-edit', style: { marginRight: '0.5rem' } }),
                                                            'Edit Note'
                                                        )
                                                    )
                                                : 
                                                    React.createElement('button', {
                                                        onClick: () => setShowNoteForm(true),
                                                        className: 'btn btn-secondary'
                                                    }, 
                                                        React.createElement('i', { className: 'fas fa-plus', style: { marginRight: '0.5rem' } }),
                                                        'Add Private Note'
                                                    )
                                            )
                                        : 
                                            React.createElement('div', null,
                                                React.createElement('textarea', {
                                                    value: noteText,
                                                    onChange: (e) => setNoteText(e.target.value),
                                                    className: 'form-textarea',
                                                    placeholder: 'Add private notes (only visible to you)...',
                                                    rows: 3
                                                }),
                                                React.createElement('div', { className: 'flex gap-2', style: { marginTop: '0.75rem' } },
                                                    React.createElement('button', {
                                                        onClick: handleNoteSubmit,
                                                        className: 'btn btn-primary btn-sm',
                                                        disabled: !noteText.trim()
                                                    }, 
                                                        React.createElement('i', { className: 'fas fa-save', style: { marginRight: '0.5rem' } }),
                                                        'Save Note'
                                                    ),
                                                    React.createElement('button', {
                                                        onClick: () => setShowNoteForm(false),
                                                        className: 'btn btn-secondary btn-sm'
                                                    }, 
                                                        React.createElement('i', { className: 'fas fa-times', style: { marginRight: '0.5rem' } }),
                                                        'Cancel'
                                                    )
                                                )
                                            )
                                    : 
                                        React.createElement('div', { 
                                            style: { 
                                                padding: '1rem',
                                                background: 'var(--bg-secondary)',
                                                borderRadius: 'var(--radius-md)',
                                                textAlign: 'center',
                                                color: 'var(--text-muted)'
                                            }
                                        },
                                            React.createElement('i', { className: 'fas fa-lock', style: { marginRight: '0.5rem' } }),
                                            'Private notes are only visible to the admin who created them'
                                        )
                                ),
                                
                                // Response Form
                                React.createElement('div', null,
                                    React.createElement('h4', { 
                                        style: { 
                                            marginBottom: '1rem', 
                                            fontWeight: '600',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        } 
                                    },
                                        React.createElement('i', { className: 'fas fa-reply' }),
                                        'Admin Response'
                                    ),
                                    !showResponseForm ? 
                                        React.createElement('div', null,
                                            selectedSuggestion.admin_response ? 
                                                React.createElement('div', null,
                                                    React.createElement('p', { 
                                                        style: { 
                                                            color: 'var(--text-secondary)', 
                                                            marginBottom: '1rem',
                                                            padding: '1rem',
                                                            background: 'var(--bg-secondary)',
                                                            borderRadius: 'var(--radius-md)',
                                                            lineHeight: '1.5',
                                                            borderLeft: '4px solid var(--primary-500)'
                                                        } 
                                                    }, selectedSuggestion.admin_response),
                                                    React.createElement('button', {
                                                        onClick: () => {
                                                            setShowResponseForm(true);
                                                            setResponseText(selectedSuggestion.admin_response || '');
                                                        },
                                                        className: 'btn btn-secondary btn-sm'
                                                    }, 
                                                        React.createElement('i', { className: 'fas fa-edit', style: { marginRight: '0.5rem' } }),
                                                        'Edit Response'
                                                    )
                                                )
                                            : 
                                                React.createElement('button', {
                                                    onClick: () => setShowResponseForm(true),
                                                    className: 'btn btn-primary'
                                                }, 
                                                    React.createElement('i', { className: 'fas fa-plus', style: { marginRight: '0.5rem' } }),
                                                    'Add Response'
                                                )
                                        )
                                    : 
                                        React.createElement('div', null,
                                            React.createElement('textarea', {
                                                value: responseText,
                                                onChange: (e) => setResponseText(e.target.value),
                                                className: 'form-textarea',
                                                placeholder: 'Type your response here... This will be visible to the student if the suggestion is public.',
                                                rows: 4
                                            }),
                                            React.createElement('div', { className: 'flex gap-2', style: { marginTop: '0.75rem' } },
                                                React.createElement('button', {
                                                    onClick: handleResponseSubmit,
                                                    className: 'btn btn-primary btn-sm',
                                                    disabled: !responseText.trim()
                                                }, 
                                                    React.createElement('i', { className: 'fas fa-paper-plane', style: { marginRight: '0.5rem' } }),
                                                    'Submit Response'
                                                ),
                                                React.createElement('button', {
                                                    onClick: () => setShowResponseForm(false),
                                                    className: 'btn btn-secondary btn-sm'
                                                }, 
                                                    React.createElement('i', { className: 'fas fa-times', style: { marginRight: '0.5rem' } }),
                                                    'Cancel'
                                                )
                                            )
                                        )
                                ),

                                // Delete Button
                                React.createElement('div', { style: { marginTop: '2rem' } },
                                    React.createElement('button', {
                                        onClick: handleDeleteSuggestion,
                                        className: 'btn btn-error'
                                    },
                                        React.createElement('i', { className: 'fas fa-trash', style: { marginRight: '0.5rem' } }),
                                        'Delete Suggestion'
                                    )
                                )
                            )
                        :
                            React.createElement('div', { className: 'card p-8 text-center' },
                                React.createElement('i', { 
                                    className: 'fas fa-mouse-pointer',
                                    style: { fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }
                                }),
                                React.createElement('h4', { 
                                    style: { 
                                        color: 'var(--text-secondary)', 
                                        marginBottom: '0.5rem' 
                                    } 
                                }, 'Select a Suggestion'),
                                React.createElement('p', { 
                                    style: { color: 'var(--text-muted)' } 
                                }, 'Click on a suggestion from the list to view details and take action')
                            )
                    )
                )
            )
        )
    );
}