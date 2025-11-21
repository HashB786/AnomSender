// Enhanced Database Service with proper delete functionality
let mockData = {
    suggestions: [
        {
            id: 1,
            content: "We need more water stations around campus, especially near the sports fields and library. Students often have to walk long distances to find drinking water.",
            category: "facilities",
            visibility: "public",
            recipient: "administration",
            urgent: true,
            status: "pending",
            upvotes: 8,
            student_id: "STU-2024-002",
            created_at: "2024-01-15T10:30:00Z"
        },
        {
            id: 2,
            content: "The library should extend its opening hours during exam season. Many students prefer to study late at night and current closing time is too early.",
            category: "academics",
            visibility: "public",
            recipient: "administration",
            urgent: false,
            status: "in-progress",
            upvotes: 15,
            student_id: null,
            created_at: "2024-01-14T14:20:00Z",
            admin_response: "We're discussing this with the library committee. Expect an update next week about extended hours during finals."
        },
        {
            id: 3,
            content: "More vegetarian and vegan options in the cafeteria would be appreciated. Current selection is very limited.",
            category: "cafeteria",
            visibility: "public",
            recipient: "facilities",
            urgent: false,
            status: "completed",
            upvotes: 23,
            student_id: "STU-2024-005",
            created_at: "2024-01-12T09:15:00Z",
            admin_response: "New vegetarian and vegan options have been added to the menu starting this Monday. Thank you for the suggestion!"
        },
        {
            id: 4,
            content: "The Wi-Fi in the dormitories is very unstable, especially during peak hours. This makes it difficult to complete online assignments.",
            category: "facilities",
            visibility: "private",
            recipient: "facilities",
            urgent: true,
            status: "in-progress",
            upvotes: 12,
            student_id: "STU-2024-003",
            created_at: "2024-01-10T16:45:00Z"
        }
    ],
    admins: [
        { username: "admin", password: "admin123", role: "principal", name: "Dr. Sarah Johnson" },
        { username: "counselor", password: "counselor123", role: "psychologist", name: "Mr. David Chen" },
        { username: "dean", password: "dean123", role: "dean", name: "Prof. Maria Rodriguez" }
    ]
};

// Enhanced Database Service with proper error handling and delete functionality
const databaseService = {
    async getSuggestions() {
        // Always try Supabase first
        if (supabase) {
            try {
                console.log('🔄 Fetching suggestions from Supabase...');
                const { data, error } = await supabase
                    .from('suggestions')
                    .select('*')
                    .order('created_at', { ascending: false });
                
                if (error) {
                    console.error('❌ Supabase error:', error);
                    throw error;
                }
                
                console.log('✅ Successfully fetched', data?.length, 'suggestions from Supabase');
                return data || [];
            } catch (error) {
                console.error('❌ Supabase error, cannot fall back to mock data:', error);
                notificationManager.show('Error connecting to database. Please refresh the page.', 'error');
                return [];
            }
        } else {
            console.error('❌ Supabase client not available');
            notificationManager.show('Database connection not available. Please refresh the page.', 'error');
            return [];
        }
    },
    
    async addSuggestion(suggestion) {
        // Always try Supabase first
        if (supabase) {
            try {
                console.log('🔄 Adding suggestion to Supabase...');
                const { data, error } = await supabase
                    .from('suggestions')
                    .insert([{
                        content: suggestion.content,
                        category: suggestion.category,
                        visibility: suggestion.visibility,
                        recipient: suggestion.recipient,
                        urgent: suggestion.urgent,
                        status: 'pending',
                        upvotes: 0,
                        student_id: suggestion.student_id || null,
                        upvoted_by: [],
                        created_at: new Date().toISOString()
                    }])
                    .select();
                
                if (error) throw error;
                
                console.log('✅ Successfully added suggestion to Supabase:', data[0]);
                return data ? data[0] : null;
            } catch (error) {
                console.error('❌ Supabase error:', error);
                notificationManager.show('Error submitting suggestion. Please try again.', 'error');
                throw error;
            }
        } else {
            console.error('❌ Supabase client not available');
            notificationManager.show('Database connection not available. Please try again.', 'error');
            throw new Error('Database not available');
        }
    },
    
    async updateSuggestion(id, updates) {
        // Always try Supabase first
        if (supabase) {
            try {
                console.log('🔄 Updating suggestion in Supabase...', id, updates);
                const { data, error } = await supabase
                    .from('suggestions')
                    .update(updates)
                    .eq('id', id)
                    .select();
                
                if (error) throw error;
                
                console.log('✅ Successfully updated suggestion in Supabase:', data[0]);
                return data ? data[0] : null;
            } catch (error) {
                console.error('❌ Supabase error:', error);
                notificationManager.show('Error updating suggestion. Please try again.', 'error');
                throw error;
            }
        } else {
            console.error('❌ Supabase client not available');
            notificationManager.show('Database connection not available. Please try again.', 'error');
            throw new Error('Database not available');
        }
    },
    
    async upvoteSuggestion(id, studentId) {
        // Always try Supabase first
        if (supabase) {
            try {
                console.log('🔄 Upvoting suggestion in Supabase...', id, studentId);
                // Get current suggestion
                const { data: current, error: fetchError } = await supabase
                    .from('suggestions')
                    .select('*')
                    .eq('id', id)
                    .single();
                
                if (fetchError) throw fetchError;

                // Check if already upvoted
                const upvotedBy = current.upvoted_by || [];
                if (upvotedBy.includes(studentId)) {
                    throw new Error('Already upvoted');
                }

                // Update upvotes and upvoted_by
                const { data, error } = await supabase
                    .from('suggestions')
                    .update({ 
                        upvotes: (current.upvotes || 0) + 1,
                        upvoted_by: [...upvotedBy, studentId]
                    })
                    .eq('id', id)
                    .select();
                
                if (error) throw error;
                
                console.log('✅ Successfully upvoted suggestion in Supabase:', data[0]);
                return data ? data[0] : null;
            } catch (error) {
                console.error('❌ Supabase error:', error);
                if (error.message === 'Already upvoted') {
                    throw error;
                } else {
                    notificationManager.show('Error upvoting suggestion. Please try again.', 'error');
                    throw error;
                }
            }
        } else {
            console.error('❌ Supabase client not available');
            notificationManager.show('Database connection not available. Please try again.', 'error');
            throw new Error('Database not available');
        }
    },

    async deleteSuggestion(id) {
        // Always try Supabase first
        if (supabase) {
            try {
                console.log('🔄 Deleting suggestion from Supabase...', id);
                const { error } = await supabase
                    .from('suggestions')
                    .delete()
                    .eq('id', id);
                
                if (error) {
                    console.error('❌ Supabase delete error:', error);
                    throw error;
                }
                
                console.log('✅ Successfully deleted suggestion from Supabase');
                return true;
            } catch (error) {
                console.error('❌ Supabase error:', error);
                notificationManager.show('Error deleting suggestion. Please try again.', 'error');
                throw error;
            }
        } else {
            console.error('❌ Supabase client not available');
            notificationManager.show('Database connection not available. Please try again.', 'error');
            throw new Error('Database not available');
        }
    },

    async getTodaysStudentSuggestions(studentId) {
        // Always try Supabase first
        if (supabase) {
            try {
                const startOfDay = new Date();
                startOfDay.setHours(0, 0, 0, 0);
                const endOfDay = new Date();
                endOfDay.setHours(23, 59, 59, 999);

                console.log('🔄 Fetching today\'s suggestions for student...', studentId);
                const { data, error } = await supabase
                    .from('suggestions')
                    .select('*')
                    .eq('student_id', studentId)
                    .gte('created_at', startOfDay.toISOString())
                    .lte('created_at', endOfDay.toISOString());
                
                if (error) throw error;
                
                console.log('✅ Successfully fetched', data?.length, 'suggestions for student today');
                return data || [];
            } catch (error) {
                console.error('❌ Supabase error:', error);
                // For demo purposes, return empty array
                return [];
            }
        } else {
            console.error('❌ Supabase client not available');
            return [];
        }
    },
    
    async verifyAdmin(username, password) {
        // Keep admin verification as mock for security (you can move this to Supabase too if needed)
        await new Promise(resolve => setTimeout(resolve, 800));
        const admin = mockData.admins.find(
            a => a.username === username && a.password === password
        );
        return admin || null;
    }
};