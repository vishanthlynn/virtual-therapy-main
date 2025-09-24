// Comprehensive therapist mock data for "The Sanctuary Nexus"

export const THERAPIST_DATA = [
  {
    id: "1",
    name: "Dr. Maya Sunridge",
    title: "Clinical Psychologist",
    specialty: "Anxiety & Mindfulness",
    subSpecialties: ["Meditation", "Stress Management", "Panic Disorders"],
    languages: ["English", "Spanish"],
    verified: true,
    rating: 4.9,
    reviewCount: 127,
    experience: 8,
    isOnline: true,
    nextAvailable: "Today",
    priceRange: { min: 80, max: 120 },
    avatar: null, // Will use initials
    bio: "Dr. Sunridge specializes in helping individuals find inner peace through evidence-based mindfulness practices. She combines traditional therapy with meditation techniques to create lasting change.",
    approach: "I believe healing happens when we learn to be present with our experiences, both pleasant and difficult. Together, we'll explore mindfulness practices that help you respond to life's challenges with greater calm and clarity.",
    education: [
      "PhD in Clinical Psychology, Stanford University",
      "MA in Contemplative Psychology, Naropa University",
      "Certified Mindfulness-Based Stress Reduction (MBSR) Instructor"
    ],
    specializations: [
      "Anxiety Disorders",
      "Mindfulness-Based Therapy",
      "Stress Management",
      "Panic Disorder Treatment",
      "Meditation Instruction"
    ],
    sessionTypes: ["Individual Therapy", "Group Sessions", "Mindfulness Workshops"],
    availableHours: {
      monday: ["9:00 AM", "2:00 PM", "6:00 PM"],
      tuesday: ["10:00 AM", "3:00 PM"],
      wednesday: ["9:00 AM", "1:00 PM", "5:00 PM"],
      thursday: ["11:00 AM", "4:00 PM"],
      friday: ["9:00 AM", "2:00 PM", "7:00 PM"]
    },
    testimonials: [
      {
        id: 1,
        text: "Dr. Sunridge helped me find peace during the most stressful period of my life. Her mindfulness techniques are life-changing.",
        author: "Sarah M.",
        rating: 5
      },
      {
        id: 2,
        text: "The meditation sessions with Dr. Sunridge have transformed how I handle anxiety. I feel more centered and confident.",
        author: "Anonymous Student",
        rating: 5
      }
    ],
    communityDescription: "A supportive space for mindful living and anxiety support",
    communityMembers: 34,
    upcomingActivities: [
      {
        id: "activity-1",
        title: "Morning Mindfulness Circle",
        type: "Group Session",
        date: "2024-01-15T09:00:00Z",
        duration: 45,
        spots: 8,
        spotsAvailable: 3
      },
      {
        id: "activity-2",
        title: "Anxiety Support Workshop",
        type: "Workshop",
        date: "2024-01-17T18:00:00Z",
        duration: 90,
        spots: 12,
        spotsAvailable: 7
      }
    ]
  },
  {
    id: "2",
    name: "Dr. James Goldleaf",
    title: "Licensed Therapist",
    specialty: "Depression & Life Transitions",
    subSpecialties: ["Career Counseling", "Relationship Issues", "CBT"],
    languages: ["English"],
    verified: true,
    rating: 4.8,
    reviewCount: 89,
    experience: 12,
    isOnline: false,
    nextAvailable: "Tomorrow",
    priceRange: { min: 90, max: 140 },
    avatar: null,
    bio: "Dr. Goldleaf helps individuals navigate life's major transitions and overcome depression through compassionate, evidence-based therapy.",
    approach: "Life is full of transitions, and sometimes we need support to navigate them successfully. I provide a safe, non-judgmental space where you can explore your feelings and develop practical strategies for moving forward.",
    education: [
      "PhD in Counseling Psychology, University of California Berkeley",
      "MA in Marriage and Family Therapy, Pepperdine University",
      "Certified in Cognitive Behavioral Therapy (CBT)"
    ],
    specializations: [
      "Depression Treatment",
      "Life Transitions",
      "Career Counseling",
      "Cognitive Behavioral Therapy",
      "Men's Mental Health"
    ],
    sessionTypes: ["Individual Therapy", "Couples Counseling"],
    availableHours: {
      monday: ["10:00 AM", "3:00 PM"],
      tuesday: ["9:00 AM", "1:00 PM", "4:00 PM"],
      wednesday: ["11:00 AM", "2:00 PM"],
      thursday: ["10:00 AM", "3:00 PM", "6:00 PM"],
      friday: ["9:00 AM", "1:00 PM"]
    },
    testimonials: [
      {
        id: 1,
        text: "Dr. Goldleaf guided me through a difficult career transition with wisdom and empathy. I couldn't have done it without his support.",
        author: "Mark T.",
        rating: 5
      }
    ],
    communityDescription: "Support for life changes and personal growth",
    communityMembers: 28,
    upcomingActivities: [
      {
        id: "activity-3",
        title: "Career Transition Support Group",
        type: "Group Session",
        date: "2024-01-16T19:00:00Z",
        duration: 60,
        spots: 10,
        spotsAvailable: 4
      }
    ]
  },
  {
    id: "3",
    name: "Dr. Luna Rivera",
    title: "Clinical Social Worker",
    specialty: "Trauma & EMDR Therapy",
    subSpecialties: ["PTSD", "Childhood Trauma", "Somatic Therapy"],
    languages: ["English", "Spanish", "Portuguese"],
    verified: true,
    rating: 5.0,
    reviewCount: 156,
    experience: 15,
    isOnline: true,
    nextAvailable: "This Week",
    priceRange: { min: 100, max: 160 },
    avatar: null,
    bio: "Dr. Rivera is a trauma specialist who helps individuals heal from past experiences using EMDR and other evidence-based approaches.",
    approach: "Healing from trauma is a journey that requires patience, courage, and the right support. I use EMDR and somatic approaches to help you process difficult experiences and reclaim your sense of safety and empowerment.",
    education: [
      "DSW in Clinical Social Work, University of Southern California",
      "MSW, Columbia University School of Social Work",
      "Certified EMDR Therapist",
      "Somatic Experiencing Practitioner"
    ],
    specializations: [
      "Trauma Recovery",
      "EMDR Therapy",
      "PTSD Treatment",
      "Childhood Trauma",
      "Somatic Therapy",
      "Complex Trauma"
    ],
    sessionTypes: ["Individual Therapy", "Intensive Sessions"],
    availableHours: {
      tuesday: ["10:00 AM", "2:00 PM"],
      wednesday: ["9:00 AM", "1:00 PM", "4:00 PM"],
      thursday: ["11:00 AM", "3:00 PM"],
      friday: ["10:00 AM", "2:00 PM", "5:00 PM"],
      saturday: ["9:00 AM", "1:00 PM"]
    },
    testimonials: [
      {
        id: 1,
        text: "Dr. Rivera helped me process trauma I'd carried for years. Her EMDR sessions were transformative and her compassion unmatched.",
        author: "Anonymous",
        rating: 5
      },
      {
        id: 2,
        text: "Finally found healing after years of struggling. Dr. Rivera creates such a safe space for difficult work.",
        author: "Community Member",
        rating: 5
      }
    ],
    communityDescription: "A safe haven for trauma survivors and healing journeys",
    communityMembers: 42,
    upcomingActivities: [
      {
        id: "activity-4",
        title: "Trauma Recovery Circle",
        type: "Support Group",
        date: "2024-01-18T17:00:00Z",
        duration: 75,
        spots: 8,
        spotsAvailable: 2
      },
      {
        id: "activity-5",
        title: "Grounding & Self-Care Workshop",
        type: "Workshop",
        date: "2024-01-20T14:00:00Z",
        duration: 120,
        spots: 15,
        spotsAvailable: 8
      }
    ]
  },
  {
    id: "4",
    name: "Dr. Zara Amber",
    title: "Licensed Professional Counselor",
    specialty: "College Student Wellness",
    subSpecialties: ["Academic Stress", "Social Anxiety", "Identity Development"],
    languages: ["English", "Mandarin"],
    verified: true,
    rating: 4.9,
    reviewCount: 203,
    experience: 6,
    isOnline: true,
    nextAvailable: "Today",
    priceRange: { min: 60, max: 100 },
    avatar: null,
    bio: "Dr. Amber specializes in supporting college students through academic pressures, social challenges, and personal growth during this transformative time.",
    approach: "College is a time of incredible growth and challenge. I understand the unique pressures students face and provide practical tools for managing stress while exploring your authentic self.",
    education: [
      "PhD in Counseling Psychology, Northwestern University",
      "MA in Student Affairs, University of Maryland",
      "Specialized Training in College Mental Health"
    ],
    specializations: [
      "College Student Counseling",
      "Academic Performance Anxiety",
      "Social Anxiety",
      "Identity Development",
      "Perfectionism",
      "Imposter Syndrome"
    ],
    sessionTypes: ["Individual Therapy", "Student Support Groups", "Academic Coaching"],
    availableHours: {
      monday: ["11:00 AM", "3:00 PM", "7:00 PM"],
      tuesday: ["9:00 AM", "1:00 PM", "5:00 PM"],
      wednesday: ["10:00 AM", "2:00 PM", "6:00 PM"],
      thursday: ["9:00 AM", "4:00 PM"],
      friday: ["11:00 AM", "3:00 PM"],
      sunday: ["2:00 PM", "6:00 PM"]
    },
    testimonials: [
      {
        id: 1,
        text: "Dr. Amber gets what it's like to be a student. She helped me overcome my perfectionism and find balance.",
        author: "College Junior",
        rating: 5
      },
      {
        id: 2,
        text: "The academic stress workshops changed my entire approach to studying and self-care.",
        author: "Graduate Student",
        rating: 5
      }
    ],
    communityDescription: "A vibrant community for student mental health and academic success",
    communityMembers: 67,
    upcomingActivities: [
      {
        id: "activity-6",
        title: "Study Stress & Self-Care",
        type: "Workshop",
        date: "2024-01-15T20:00:00Z",
        duration: 60,
        spots: 20,
        spotsAvailable: 12
      },
      {
        id: "activity-7",
        title: "Social Connection Circle",
        type: "Group Session",
        date: "2024-01-17T19:00:00Z",
        duration: 90,
        spots: 12,
        spotsAvailable: 5
      }
    ]
  },
  {
    id: "5",
    name: "Dr. River Stone",
    title: "Psychiatric Nurse Practitioner",
    specialty: "Holistic Mental Health",
    subSpecialties: ["Medication Management", "Integrative Approaches", "Wellness Coaching"],
    languages: ["English"],
    verified: true,
    rating: 4.7,
    reviewCount: 94,
    experience: 10,
    isOnline: false,
    nextAvailable: "Next Week",
    priceRange: { min: 120, max: 180 },
    avatar: null,
    bio: "Dr. Stone combines traditional psychiatric care with holistic approaches to support comprehensive mental wellness and medication management.",
    approach: "I believe in treating the whole person, not just symptoms. We'll work together to find the right balance of therapeutic approaches, medication when needed, and lifestyle changes for optimal mental health.",
    education: [
      "DNP in Psychiatric Mental Health, Johns Hopkins University",
      "MS in Psychiatric Nursing, Yale School of Nursing",
      "Certified in Integrative Mental Health"
    ],
    specializations: [
      "Medication Management",
      "Integrative Psychiatry",
      "Holistic Mental Health",
      "Wellness Coaching",
      "Nutritional Psychiatry"
    ],
    sessionTypes: ["Psychiatric Consultations", "Medication Reviews", "Wellness Planning"],
    availableHours: {
      monday: ["9:00 AM", "2:00 PM"],
      tuesday: ["10:00 AM", "3:00 PM"],
      wednesday: ["9:00 AM", "1:00 PM"],
      thursday: ["11:00 AM", "4:00 PM"],
      friday: ["10:00 AM", "2:00 PM"]
    },
    testimonials: [
      {
        id: 1,
        text: "Dr. Stone's holistic approach helped me find the right medication while improving my overall wellness.",
        author: "Long-term Patient",
        rating: 5
      }
    ],
    communityDescription: "Holistic wellness and medication support community",
    communityMembers: 23,
    upcomingActivities: [
      {
        id: "activity-8",
        title: "Nutrition & Mental Health",
        type: "Educational Session",
        date: "2024-01-19T16:00:00Z",
        duration: 45,
        spots: 15,
        spotsAvailable: 9
      }
    ]
  }
];

// Generate anonymous community member names
export const ANONYMOUS_NAMES = [
  "Mindful Owl", "Gentle Bear", "Wise Fox", "Calm Deer", "Brave Wolf",
  "Peaceful Dolphin", "Strong Eagle", "Kind Rabbit", "Serene Swan", "Caring Elephant",
  "Thoughtful Panda", "Resilient Tiger", "Compassionate Butterfly", "Hopeful Hummingbird",
  "Creative Octopus", "Patient Turtle", "Joyful Otter", "Balanced Crane", "Nurturing Whale",
  "Courageous Lion", "Gentle Giraffe", "Wise Raven", "Peaceful Koala", "Bright Firefly"
];

// Sample community messages
export const SAMPLE_MESSAGES = [
  {
    id: 1,
    author: "Mindful Owl",
    content: "Just wanted to share that I had a breakthrough in my meditation practice today. Sometimes the smallest moments of clarity feel the most profound.",
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    type: "share"
  },
  {
    id: 2,
    author: "Gentle Bear",
    content: "Feeling grateful for this community today. It's so comforting to know we're all supporting each other on this journey.",
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    type: "gratitude"
  },
  {
    id: 3,
    author: "Wise Fox",
    content: "Quick reminder that it's okay to take breaks when you need them. Self-care isn't selfish. 💚",
    timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    type: "reminder"
  },
  {
    id: 4,
    author: "Calm Deer",
    content: "Today's anxiety was challenging, but I used the breathing techniques we learned. They really help center me.",
    timestamp: new Date(Date.now() - 1000 * 60 * 180), // 3 hours ago
    type: "technique"
  }
];

export const MESSAGE_TYPES = {
  share: { color: "bg-blue-50 border-blue-200", icon: "💭" },
  gratitude: { color: "bg-green-50 border-green-200", icon: "🙏" },
  reminder: { color: "bg-yellow-50 border-yellow-200", icon: "💡" },
  technique: { color: "bg-purple-50 border-purple-200", icon: "🧘" },
  question: { color: "bg-orange-50 border-orange-200", icon: "❓" },
  celebration: { color: "bg-pink-50 border-pink-200", icon: "🎉" }
};