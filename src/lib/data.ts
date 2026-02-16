export type Lesson = {
    id: string;
    title: string;
    description: string;
    duration: string;
    completed: boolean;
};

export type Unit = {
    id: string;
    title: string;
    description: string;
    lessons: Lesson[];
};

export const units: Unit[] = [
    {
        id: 'unit-1',
        title: 'Unit 1: Basics',
        description: 'Selamlaşma, Alfabe, Temel Cümle Kurulumu',
        lessons: [
            {
                id: 'lesson-1-1',
                title: 'Greetings & Introduction',
                description: 'Learn how to say hello and introduce yourself in everyday situations.',
                duration: '5 min',
                completed: false,
            },
            {
                id: 'lesson-1-2',
                title: 'The Alphabet',
                description: 'Master the English alphabet and correct pronunciation of each letter.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-1-3',
                title: 'Basic Sentences',
                description: 'Construct simple sentences with subject and verb (I am, You are...).',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-1-4',
                title: 'Numbers & Counting',
                description: 'Learn numbers from 1 to 100 and basic counting in English.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-1-5',
                title: 'Colors & Shapes',
                description: 'Describe objects using colors and basic shapes vocabulary.',
                duration: '8 min',
                completed: false,
            },
            {
                id: 'lesson-1-6',
                title: 'Days & Months',
                description: 'Learn the days of the week, months of the year, and seasons.',
                duration: '10 min',
                completed: false,
            },
        ],
    },
    {
        id: 'unit-2',
        title: 'Unit 2: Daily Life',
        description: 'Saatler, Hobiler, Günlük Rutinler',
        lessons: [
            {
                id: 'lesson-2-1',
                title: 'Telling Time',
                description: 'Learn to ask and tell the time using AM/PM and 24-hour format.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-2-2',
                title: 'Hobbies & Interests',
                description: 'Talk about what you like to do in your free time.',
                duration: '12 min',
                completed: false,
            },
            {
                id: 'lesson-2-3',
                title: 'Daily Routines',
                description: 'Describe your typical day from morning to night.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-2-4',
                title: 'Food & Ordering',
                description: 'Learn food vocabulary and how to order at a restaurant.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-2-5',
                title: 'Shopping Essentials',
                description: 'Practice buying items, asking prices, and making payments.',
                duration: '12 min',
                completed: false,
            },
            {
                id: 'lesson-2-6',
                title: 'Weather & Seasons',
                description: 'Describe weather conditions and talk about seasonal activities.',
                duration: '10 min',
                completed: false,
            },
        ],
    },
    {
        id: 'unit-3',
        title: 'Unit 3: Travel',
        description: 'Havaalanı, Otel Rezervasyonu, Yol Tarifi',
        lessons: [
            {
                id: 'lesson-3-1',
                title: 'At the Airport',
                description: 'Navigate through check-in, security, and boarding.',
                duration: '20 min',
                completed: false,
            },
            {
                id: 'lesson-3-2',
                title: 'Hotel Reservation',
                description: 'Book a room, ask for amenities, and handle check-in/check-out.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-3-3',
                title: 'Asking Directions',
                description: 'Find your way around a new city using key navigation phrases.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-3-4',
                title: 'Public Transportation',
                description: 'Use buses, trains, and taxis with confidence in English.',
                duration: '12 min',
                completed: false,
            },
            {
                id: 'lesson-3-5',
                title: 'Sightseeing & Tours',
                description: 'Ask about attractions, buy tickets, and join guided tours.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-3-6',
                title: 'Emergency Situations',
                description: 'Handle emergencies abroad — health, lost items, and getting help.',
                duration: '10 min',
                completed: false,
            },
        ],
    },
    {
        id: 'unit-4',
        title: 'Unit 4: Work & Business',
        description: 'İş Görüşmesi, E-posta Yazımı, Toplantılar',
        lessons: [
            {
                id: 'lesson-4-1',
                title: 'Job Interview Basics',
                description: 'Prepare for common interview questions and professional introductions.',
                duration: '20 min',
                completed: false,
            },
            {
                id: 'lesson-4-2',
                title: 'Writing Professional Emails',
                description: 'Structure formal and semi-formal emails for workplace communication.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-4-3',
                title: 'Office Vocabulary',
                description: 'Learn essential workplace vocabulary: meetings, deadlines, and teamwork.',
                duration: '12 min',
                completed: false,
            },
            {
                id: 'lesson-4-4',
                title: 'Phone Calls & Video Meetings',
                description: 'Handle business calls and video conferences in English.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-4-5',
                title: 'Presenting Ideas',
                description: 'Give clear presentations and express opinions in professional settings.',
                duration: '18 min',
                completed: false,
            },
        ],
    },
    {
        id: 'unit-5',
        title: 'Unit 5: Social English',
        description: 'Arkadaşlık, Sosyal Medya, Günlük Konuşmalar',
        lessons: [
            {
                id: 'lesson-5-1',
                title: 'Making Friends',
                description: 'Start conversations, make small talk, and build friendships.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-5-2',
                title: 'Invitations & Plans',
                description: 'Invite people, accept or decline plans, and suggest alternatives.',
                duration: '12 min',
                completed: false,
            },
            {
                id: 'lesson-5-3',
                title: 'Expressing Feelings',
                description: 'Describe emotions and share how you feel in different situations.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-5-4',
                title: 'Slang & Informal English',
                description: 'Understand common slang, abbreviations, and casual expressions.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-5-5',
                title: 'Cultural Conversations',
                description: 'Discuss movies, music, sports, and cultural topics naturally.',
                duration: '12 min',
                completed: false,
            },
        ],
    },
    {
        id: 'unit-6',
        title: 'Unit 6: Grammar Mastery',
        description: 'Zamanlar, Cümle Yapısı, İleri Gramer',
        lessons: [
            {
                id: 'lesson-6-1',
                title: 'Present Tenses',
                description: 'Master Simple Present and Present Continuous tenses with examples.',
                duration: '20 min',
                completed: false,
            },
            {
                id: 'lesson-6-2',
                title: 'Past Tenses',
                description: 'Learn Simple Past, Past Continuous, and Past Perfect tenses.',
                duration: '20 min',
                completed: false,
            },
            {
                id: 'lesson-6-3',
                title: 'Future Tenses',
                description: 'Express plans, predictions, and scheduled events with future tenses.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-6-4',
                title: 'Conditionals (If Clauses)',
                description: 'Use Type 0, 1, 2, and 3 conditionals to express possibilities.',
                duration: '18 min',
                completed: false,
            },
            {
                id: 'lesson-6-5',
                title: 'Passive Voice',
                description: 'Transform active sentences to passive and understand when to use each.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-6-6',
                title: 'Reported Speech',
                description: 'Convert direct speech to reported speech in various tenses.',
                duration: '15 min',
                completed: false,
            },
        ],
    },
];
