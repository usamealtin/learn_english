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
                description: 'Learn how to say hello and introduce yourself.',
                duration: '5 min',
                completed: false,
            },
            {
                id: 'lesson-1-2',
                title: 'The Alphabet',
                description: 'Master the English alphabet and pronunciation.',
                duration: '10 min',
                completed: false,
            },
            {
                id: 'lesson-1-3',
                title: 'Basic Sentences',
                description: 'Construct simple sentences with subject and verb.',
                duration: '15 min',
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
                description: 'Learn to ask and tell the time.',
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
                description: 'Navigate through check-in and security.',
                duration: '20 min',
                completed: false,
            },
            {
                id: 'lesson-3-2',
                title: 'Hotel Reservation',
                description: 'Book a room and ask for amenities.',
                duration: '15 min',
                completed: false,
            },
            {
                id: 'lesson-3-3',
                title: 'Asking Directions',
                description: 'Find your way around a new city.',
                duration: '10 min',
                completed: false,
            },
        ],
    },
];
