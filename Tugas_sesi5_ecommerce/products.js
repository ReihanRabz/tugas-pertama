
// ==========================================
// BELIBOOK.COM - PRODUCT DATABASE
// 100 BOOKS: 40 INTERNATIONAL + 60 INDONESIAN
// ==========================================

// Daftar kategori buku
const bookCategories = [
    "Fiction",
    "Self Improvement",
    "Business",
    "Technology",
    "Biography",
    "Education",
    "Religion",
    "History",
    "Romance",
    "Fantasy"
];

// Data utama buku
const products = [

    // ==========================================
    // 40 INTERNATIONAL BOOKS
    // ==========================================

    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Improvement",
        origin: "International",
        price: 125000,
        rating: 4.9,
        description: "A practical guide to building good habits and breaking bad ones."
    },
    {
        id: 2,
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "Business",
        origin: "International",
        price: 115000,
        rating: 4.8,
        description: "Lessons about wealth, greed, happiness, and personal finance."
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert T. Kiyosaki",
        category: "Business",
        origin: "International",
        price: 110000,
        rating: 4.7,
        description: "A book about financial literacy and different approaches to money."
    },
    {
        id: 4,
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        category: "Self Improvement",
        origin: "International",
        price: 135000,
        rating: 4.8,
        description: "Seven principles for personal and professional effectiveness."
    },
    {
        id: 5,
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        category: "Business",
        origin: "International",
        price: 95000,
        rating: 4.6,
        description: "Classic principles about mindset, ambition, and achievement."
    },
    {
        id: 6,
        title: "The Subtle Art of Not Giving a F*ck",
        author: "Mark Manson",
        category: "Self Improvement",
        origin: "International",
        price: 120000,
        rating: 4.6,
        description: "A different perspective on values, priorities, and happiness."
    },
    {
        id: 7,
        title: "Deep Work",
        author: "Cal Newport",
        category: "Self Improvement",
        origin: "International",
        price: 130000,
        rating: 4.8,
        description: "How to focus without distraction in a demanding world."
    },
    {
        id: 8,
        title: "Start With Why",
        author: "Simon Sinek",
        category: "Business",
        origin: "International",
        price: 125000,
        rating: 4.7,
        description: "Discover how inspiring leaders communicate their purpose."
    },
    {
        id: 9,
        title: "The Lean Startup",
        author: "Eric Ries",
        category: "Business",
        origin: "International",
        price: 145000,
        rating: 4.6,
        description: "A methodology for developing successful startups."
    },
    {
        id: 10,
        title: "Zero to One",
        author: "Peter Thiel",
        category: "Business",
        origin: "International",
        price: 125000,
        rating: 4.7,
        description: "Notes on startups, innovation, and building the future."
    },
    {
        id: 11,
        title: "The Intelligent Investor",
        author: "Benjamin Graham",
        category: "Business",
        origin: "International",
        price: 155000,
        rating: 4.8,
        description: "A classic introduction to value investing."
    },
    {
        id: 12,
        title: "The 4-Hour Workweek",
        author: "Timothy Ferriss",
        category: "Business",
        origin: "International",
        price: 140000,
        rating: 4.5,
        description: "A guide to productivity, lifestyle design, and entrepreneurship."
    },
    {
        id: 13,
        title: "How to Win Friends and Influence People",
        author: "Dale Carnegie",
        category: "Self Improvement",
        origin: "International",
        price: 100000,
        rating: 4.8,
        description: "Practical lessons about communication and relationships."
    },
    {
        id: 14,
        title: "Mindset",
        author: "Carol S. Dweck",
        category: "Self Improvement",
        origin: "International",
        price: 120000,
        rating: 4.7,
        description: "Explores the difference between fixed and growth mindsets."
    },
    {
        id: 15,
        title: "Can't Hurt Me",
        author: "David Goggins",
        category: "Biography",
        origin: "International",
        price: 145000,
        rating: 4.8,
        description: "A memoir about discipline, resilience, and mental toughness."
    },
    {
        id: 16,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        origin: "International",
        price: 95000,
        rating: 4.7,
        description: "A shepherd travels in search of treasure and his personal destiny."
    },
    {
        id: 17,
        title: "1984",
        author: "George Orwell",
        category: "Fiction",
        origin: "International",
        price: 90000,
        rating: 4.7,
        description: "A dystopian novel about surveillance and totalitarianism."
    },
    {
        id: 18,
        title: "Animal Farm",
        author: "George Orwell",
        category: "Fiction",
        origin: "International",
        price: 85000,
        rating: 4.6,
        description: "A political allegory about power and revolution."
    },
    {
        id: 19,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Fiction",
        origin: "International",
        price: 110000,
        rating: 4.8,
        description: "A novel exploring justice, prejudice, and childhood."
    },
    {
        id: 20,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Romance",
        origin: "International",
        price: 95000,
        rating: 4.7,
        description: "A classic story about love, social expectations, and relationships."
    },
    {
        id: 21,
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        category: "Fantasy",
        origin: "International",
        price: 150000,
        rating: 4.9,
        description: "A young wizard discovers a magical world."
    },
    {
        id: 22,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        origin: "International",
        price: 135000,
        rating: 4.8,
        description: "Bilbo Baggins joins an unexpected adventure."
    },
    {
        id: 23,
        title: "The Lord of the Rings",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        origin: "International",
        price: 220000,
        rating: 4.9,
        description: "An epic fantasy journey to destroy a powerful ring."
    },
    {
        id: 24,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        origin: "International",
        price: 90000,
        rating: 4.5,
        description: "A story about wealth, ambition, and the American Dream."
    },
    {
        id: 25,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        origin: "International",
        price: 160000,
        rating: 4.8,
        description: "An exploration of the history and development of humankind."
    },
    {
        id: 26,
        title: "Homo Deus",
        author: "Yuval Noah Harari",
        category: "History",
        origin: "International",
        price: 155000,
        rating: 4.7,
        description: "Explores possible futures of humanity and technology."
    },
    {
        id: 27,
        title: "Factfulness",
        author: "Hans Rosling",
        category: "Education",
        origin: "International",
        price: 130000,
        rating: 4.7,
        description: "A fact-based approach to understanding the world."
    },
    {
        id: 28,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Education",
        origin: "International",
        price: 125000,
        rating: 4.6,
        description: "An accessible introduction to cosmology and the universe."
    },
    {
        id: 29,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        category: "Self Improvement",
        origin: "International",
        price: 115000,
        rating: 4.6,
        description: "A guide to mindfulness and living in the present."
    },
    {
        id: 30,
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        category: "Biography",
        origin: "International",
        price: 100000,
        rating: 4.8,
        description: "A reflection on meaning, suffering, and human resilience."
    },
    {
        id: 31,
        title: "The Four Agreements",
        author: "Don Miguel Ruiz",
        category: "Self Improvement",
        origin: "International",
        price: 95000,
        rating: 4.6,
        description: "Four principles for personal freedom and a meaningful life."
    },
    {
        id: 32,
        title: "The Art of War",
        author: "Sun Tzu",
        category: "History",
        origin: "International",
        price: 85000,
        rating: 4.7,
        description: "An ancient Chinese text about strategy and leadership."
    },
    {
        id: 33,
        title: "The 5 AM Club",
        author: "Robin Sharma",
        category: "Self Improvement",
        origin: "International",
        price: 125000,
        rating: 4.5,
        description: "A framework for building productive morning routines."
    },
    {
        id: 34,
        title: "Ikigai",
        author: "Hector Garcia and Francesc Miralles",
        category: "Self Improvement",
        origin: "International",
        price: 110000,
        rating: 4.6,
        description: "Explores the Japanese concept of purpose and longevity."
    },
    {
        id: 35,
        title: "Dune",
        author: "Frank Herbert",
        category: "Fantasy",
        origin: "International",
        price: 145000,
        rating: 4.7,
        description: "An epic science fiction story set on the desert planet Arrakis."
    },
    {
        id: 36,
        title: "The Hunger Games",
        author: "Suzanne Collins",
        category: "Fantasy",
        origin: "International",
        price: 120000,
        rating: 4.6,
        description: "A young woman fights for survival in a televised competition."
    },
    {
        id: 37,
        title: "The Fault in Our Stars",
        author: "John Green",
        category: "Romance",
        origin: "International",
        price: 105000,
        rating: 4.6,
        description: "A moving story about love, life, and loss."
    },
    {
        id: 38,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        category: "Fiction",
        origin: "International",
        price: 125000,
        rating: 4.6,
        description: "A mystery thriller involving history, art, and secret societies."
    },
    {
        id: 39,
        title: "Steve Jobs",
        author: "Walter Isaacson",
        category: "Biography",
        origin: "International",
        price: 175000,
        rating: 4.8,
        description: "The biography of Apple's co-founder."
    },
    {
        id: 40,
        title: "Educated",
        author: "Tara Westover",
        category: "Biography",
        origin: "International",
        price: 135000,
        rating: 4.7,
        description: "A memoir about education, family, and self-discovery."
    },

    // ==========================================
    // 60 INDONESIAN BOOKS
    // ==========================================

    {
        id: 41,
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        category: "Fiction",
        origin: "Indonesia",
        price: 95000,
        rating: 4.9,
        description: "The inspiring story of ten children pursuing education in Belitung."
    },
    {
        id: 42,
        title: "Sang Pemimpi",
        author: "Andrea Hirata",
        category: "Fiction",
        origin: "Indonesia",
        price: 90000,
        rating: 4.7,
        description: "A story about dreams, friendship, and determination."
    },
    {
        id: 43,
        title: "Edensor",
        author: "Andrea Hirata",
        category: "Fiction",
        origin: "Indonesia",
        price: 95000,
        rating: 4.7,
        description: "An adventure about education and discovering the world."
    },
    {
        id: 44,
        title: "Ayah",
        author: "Andrea Hirata",
        category: "Fiction",
        origin: "Indonesia",
        price: 95000,
        rating: 4.6,
        description: "A heartfelt novel about fatherhood and love."
    },
    {
        id: 45,
        title: "Bumi",
        author: "Tere Liye",
        category: "Fantasy",
        origin: "Indonesia",
        price: 105000,
        rating: 4.8,
        description: "A fantasy adventure introducing a hidden parallel world."
    },
    {
        id: 46,
        title: "Bulan",
        author: "Tere Liye",
        category: "Fantasy",
        origin: "Indonesia",
        price: 105000,
        rating: 4.8,
        description: "The continuation of an adventure across mysterious worlds."
    },
    {
        id: 47,
        title: "Matahari",
        author: "Tere Liye",
        category: "Fantasy",
        origin: "Indonesia",
        price: 110000,
        rating: 4.8,
        description: "An adventure involving friendship and extraordinary powers."
    },
    {
        id: 48,
        title: "Hujan",
        author: "Tere Liye",
        category: "Romance",
        origin: "Indonesia",
        price: 95000,
        rating: 4.8,
        description: "A story about love, memories, loss, and the future."
    },
    {
        id: 49,
        title: "Rindu",
        author: "Tere Liye",
        category: "Fiction",
        origin: "Indonesia",
        price: 100000,
        rating: 4.7,
        description: "A historical journey filled with questions about life."
    },
    {
        id: 50,
        title: "Pulang",
        author: "Tere Liye",
        category: "Fiction",
        origin: "Indonesia",
        price: 100000,
        rating: 4.7,
        description: "A novel about family, loyalty, and the meaning of home."
    },
    {
        id: 51,
        title: "Pergi",
        author: "Tere Liye",
        category: "Fiction",
        origin: "Indonesia",
        price: 100000,
        rating: 4.7,
        description: "A continuation of the journey of Bujang."
    },
    {
        id: 52,
        title: "Negeri 5 Menara",
        author: "Ahmad Fuadi",
        category: "Fiction",
        origin: "Indonesia",
        price: 95000,
        rating: 4.8,
        description: "A story about friendship, education, and the power of dreams."
    },
    {
        id: 53,
        title: "Ranah 3 Warna",
        author: "Ahmad Fuadi",
        category: "Fiction",
        origin: "Indonesia",
        price: 95000,
        rating: 4.7,
        description: "A journey of persistence and pursuing higher education."
    },
    {
        id: 54,
        title: "Rantau 1 Muara",
        author: "Ahmad Fuadi",
        category: "Fiction",
        origin: "Indonesia",
        price: 100000,
        rating: 4.7,
        description: "A story about finding purpose and building a future."
    },
    {
        id: 55,
        title: "Bumi Manusia",
        author: "Pramoedya Ananta Toer",
        category: "History",
        origin: "Indonesia",
        price: 120000,
        rating: 4.9,
        description: "A historical novel about colonial Indonesia and social injustice."
    },
    {
        id: 56,
        title: "Anak Semua Bangsa",
        author: "Pramoedya Ananta Toer",
        category: "History",
        origin: "Indonesia",
        price: 120000,
        rating: 4.8,
        description: "A continuation of the story of Minke."
    },
    {
        id: 57,
        title: "Jejak Langkah",
        author: "Pramoedya Ananta Toer",
        category: "History",
        origin: "Indonesia",
        price: 125000,
        rating: 4.8,
        description: "A novel about journalism, activism, and national awakening."
    },
    {
        id: 58,
        title: "Rumah Kaca",
        author: "Pramoedya Ananta Toer",
        category: "History",
        origin: "Indonesia",
        price: 125000,
        rating: 4.8,
        description: "The final novel in the Buru Quartet."
    },
    {
        id: 59,
        title: "Cantik Itu Luka",
        author: "Eka Kurniawan",
        category: "Fiction",
        origin: "Indonesia",
        price: 135000,
        rating: 4.7,
        description: "A multi-generational story blending history and magical realism."
    },
    {
        id: 60,
        title: "Lelaki Harimau",
        author: "Eka Kurniawan",
        category: "Fiction",
        origin: "Indonesia",
        price: 110000,
        rating: 4.6,
        description: "A literary novel about family, violence, and human nature."
    },
    {
        id: 61,
        title: "Pulang",
        author: "Leila S. Chudori",
        category: "History",
        origin: "Indonesia",
        price: 125000,
        rating: 4.7,
        description: "A novel about exile, identity, and Indonesian history."
    },
    {
        id: 62,
        title: "Laut Bercerita",
        author: "Leila S. Chudori",
        category: "History",
        origin: "Indonesia",
        price: 115000,
        rating: 4.9,
        description: "A novel inspired by political events and the experience of loss."
    },
    {
        id: 63,
        title: "Perahu Kertas",
        author: "Dee Lestari",
        category: "Romance",
        origin: "Indonesia",
        price: 105000,
        rating: 4.7,
        description: "A romantic story about dreams, creativity, and finding oneself."
    },
    {
        id: 64,
        title: "Supernova: Ksatria, Puteri, dan Bintang Jatuh",
        author: "Dee Lestari",
        category: "Fiction",
        origin: "Indonesia",
        price: 110000,
        rating: 4.6,
        description: "A novel combining romance, science, and philosophy."
    },
    {
        id: 65,
        title: "Filosofi Kopi",
        author: "Dee Lestari",
        category: "Fiction",
        origin: "Indonesia",
        price: 90000,
        rating: 4.6,
        description: "A collection of stories about life, friendship, and coffee."
    },
    {
        id: 66,
        title: "Aroma Karsa",
        author: "Dee Lestari",
        category: "Fantasy",
        origin: "Indonesia",
        price: 145000,
        rating: 4.8,
        description: "A mystery adventure involving extraordinary senses and ancient secrets."
    },
    {
        id: 67,
        title: "Pride and Prejudice Indonesia",
        author: "Various Authors",
        category: "Romance",
        origin: "Indonesia",
        price: 85000,
        rating: 4.2,
        description: "An Indonesian romance-themed fictional collection."
    },
    {
        id: 68,
        title: "Dilan: Dia adalah Dilanku Tahun 1990",
        author: "Pidi Baiq",
        category: "Romance",
        origin: "Indonesia",
        price: 95000,
        rating: 4.7,
        description: "A nostalgic teenage romance set in Bandung."
    },
    {
        id: 69,
        title: "Dilan 1991",
        author: "Pidi Baiq",
        category: "Romance",
        origin: "Indonesia",
        price: 95000,
        rating: 4.6,
        description: "The continuation of Dilan and Milea's love story."
    },
    {
        id: 70,
        title: "Milea: Suara dari Dilan",
        author: "Pidi Baiq",
        category: "Romance",
        origin: "Indonesia",
        price: 100000,
        rating: 4.6,
        description: "The story of Dilan and Milea from Dilan's perspective."
    },
    {
        id: 71,
        title: "Koala Kumal",
        author: "Raditya Dika",
        category: "Fiction",
        origin: "Indonesia",
        price: 85000,
        rating: 4.5,
        description: "Humorous stories about relationships and everyday life."
    },
    {
        id: 72,
        title: "Manusia Setengah Salmon",
        author: "Raditya Dika",
        category: "Fiction",
        origin: "Indonesia",
        price: 85000,
        rating: 4.5,
        description: "A humorous collection about change and growing up."
    },
    {
        id: 73,
        title: "Kambing Jantan",
        author: "Raditya Dika",
        category: "Fiction",
        origin: "Indonesia",
        price: 80000,
        rating: 4.4,
        description: "A humorous diary about student life and personal experiences."
    },
    {
        id: 74,
        title: "Sebuah Seni untuk Bersikap Bodo Amat",
        author: "Mark Manson",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 95000,
        rating: 4.7,
        description: "The Indonesian edition of a popular book about priorities."
    },
    {
        id: 75,
        title: "Filosofi Teras",
        author: "Henry Manampiring",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 105000,
        rating: 4.9,
        description: "An introduction to Stoic philosophy for modern life."
    },
    {
        id: 76,
        title: "Sebuah Seni untuk Memahami Kekasih",
        author: "Robert A. Johnson",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 90000,
        rating: 4.4,
        description: "A reflective book about relationships and understanding others."
    },
    {
        id: 77,
        title: "Berani Tidak Disukai",
        author: "Ichiro Kishimi and Fumitake Koga",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 110000,
        rating: 4.8,
        description: "A dialogue about Adlerian psychology and personal freedom."
    },
    {
        id: 78,
        title: "Atomic Habits Edisi Indonesia",
        author: "James Clear",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 120000,
        rating: 4.8,
        description: "The Indonesian edition of a guide to building better habits."
    },
    {
        id: 79,
        title: "Grit",
        author: "Angela Duckworth",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 115000,
        rating: 4.6,
        description: "Explores the role of passion and perseverance in achievement."
    },
    {
        id: 80,
        title: "The Psychology of Money Edisi Indonesia",
        author: "Morgan Housel",
        category: "Business",
        origin: "Indonesia",
        price: 110000,
        rating: 4.8,
        description: "The Indonesian edition of lessons about money and behavior."
    },
    {
        id: 81,
        title: "Bicara Itu Ada Seninya",
        author: "Oh Su Hyang",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 95000,
        rating: 4.6,
        description: "Practical lessons about communication and speaking effectively."
    },
    {
        id: 82,
        title: "Seni Hidup Minimalis",
        author: "Francine Jay",
        category: "Self Improvement",
        origin: "Indonesia",
        price: 90000,
        rating: 4.5,
        description: "A guide to simplifying possessions and everyday life."
    },
    {
        id: 83,
        title: "Marketing 4.0",
        author: "Philip Kotler",
        category: "Business",
        origin: "Indonesia",
        price: 135000,
        rating: 4.6,
        description: "An introduction to marketing in a connected digital world."
    },
    {
        id: 84,
        title: "Marketing 5.0",
        author: "Philip Kotler",
        category: "Business",
        origin: "Indonesia",
        price: 145000,
        rating: 4.6,
        description: "Explores technology-driven marketing and customer experience."
    },
    {
        id: 85,
        title: "Business Model Generation",
        author: "Alexander Osterwalder",
        category: "Business",
        origin: "Indonesia",
        price: 150000,
        rating: 4.7,
        description: "A visual guide to designing and developing business models."
    },
    {
        id: 86,
        title: "Rich Dad Poor Dad Edisi Indonesia",
        author: "Robert T. Kiyosaki",
        category: "Business",
        origin: "Indonesia",
        price: 105000,
        rating: 4.7,
        description: "The Indonesian edition of a personal finance classic."
    },
    {
        id: 87,
        title: "Atomic Habits Workbook",
        author: "James Clear",
        category: "Education",
        origin: "Indonesia",
        price: 95000,
        rating: 4.5,
        description: "A practical workbook for applying habit-building principles."
    },
    {
        id: 88,
        title: "Sejarah Indonesia Modern",
        author: "M.C. Ricklefs",
        category: "History",
        origin: "Indonesia",
        price: 175000,
        rating: 4.7,
        description: "A historical overview of Indonesia's modern development."
    },
    {
        id: 89,
        title: "Madilog",
        author: "Tan Malaka",
        category: "History",
        origin: "Indonesia",
        price: 95000,
        rating: 4.6,
        description: "A work exploring materialism, dialectics, and logic."
    },
    {
        id: 90,
        title: "Di Bawah Bendera Revolusi",
        author: "Soekarno",
        category: "History",
        origin: "Indonesia",
        price: 150000,
        rating: 4.8,
        description: "A collection of writings by Indonesia's first president."
    },
    {
        id: 91,
        title: "Habis Gelap Terbitlah Terang",
        author: "R.A. Kartini",
        category: "Biography",
        origin: "Indonesia",
        price: 85000,
        rating: 4.7,
        description: "Letters reflecting Kartini's thoughts on education and women's rights."
    },
    {
        id: 92,
        title: "Biografi B.J. Habibie",
        author: "A. Makmur Makka",
        category: "Biography",
        origin: "Indonesia",
        price: 110000,
        rating: 4.6,
        description: "A biography of Indonesian engineer and president B.J. Habibie."
    },
    {
        id: 93,
        title: "Soekarno: Penyambung Lidah Rakyat Indonesia",
        author: "Cindy Adams",
        category: "Biography",
        origin: "Indonesia",
        price: 120000,
        rating: 4.7,
        description: "A biography of Indonesia's founding president."
    },
    {
        id: 94,
        title: "Api Sejarah",
        author: "Ahmad Mansur Suryanegara",
        category: "History",
        origin: "Indonesia",
        price: 140000,
        rating: 4.7,
        description: "A study of the role of Islam in Indonesian history."
    },
    {
        id: 95,
        title: "Tenggelamnya Kapal Van der Wijck",
        author: "Hamka",
        category: "Romance",
        origin: "Indonesia",
        price: 90000,
        rating: 4.8,
        description: "A classic Indonesian novel about love and social traditions."
    },
    {
        id: 96,
        title: "Di Bawah Lindungan Ka'bah",
        author: "Hamka",
        category: "Romance",
        origin: "Indonesia",
        price: 85000,
        rating: 4.7,
        description: "A classic story of love, faith, and sacrifice."
    },
    {
        id: 97,
        title: "Ayat-Ayat Cinta",
        author: "Habiburrahman El Shirazy",
        category: "Romance",
        origin: "Indonesia",
        price: 105000,
        rating: 4.7,
        description: "A romance novel exploring love, faith, and cultural differences."
    },
    {
        id: 98,
        title: "Ketika Cinta Bertasbih",
        author: "Habiburrahman El Shirazy",
        category: "Romance",
        origin: "Indonesia",
        price: 110000,
        rating: 4.6,
        description: "A story about faith, education, and the search for love."
    },
    {
        id: 99,
        title: "Negeri Para Bedebah",
        author: "Tere Liye",
        category: "Fiction",
        origin: "Indonesia",
        price: 105000,
        rating: 4.7,
        description: "A political and financial thriller about power and corruption."
    },
    {
        id: 100,
        title: "Orang-Orang Biasa",
        author: "Andrea Hirata",
        category: "Fiction",
        origin: "Indonesia",
        price: 100000,
        rating: 4.6,
        description: "A humorous story about ordinary people and extraordinary plans."
    }
];


// ==========================================
// GOOGLE BOOKS API - COVER IMAGE LOADER
// ==========================================

// Membuat gambar cadangan jika sampul tidak ditemukan
function getFallbackCover(book) {
    const title = encodeURIComponent(book.title);

    return `https://placehold.co/400x600/F7F8FA/142746?text=${title}`;
}


// Mengambil gambar sampul berdasarkan judul dan penulis

async function getBookCover(book) {

    const query = encodeURIComponent(
        `${book.title} ${book.author}`
    );

    const apiURL =
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=5`;

    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {

            // Cari hasil yang memiliki gambar sampul
            const bookWithCover = data.items.find(item => {
                return item.volumeInfo?.imageLinks?.thumbnail ||
                       item.volumeInfo?.imageLinks?.smallThumbnail;
            });

            if (bookWithCover) {

                const imageLinks =
                    bookWithCover.volumeInfo.imageLinks;

                const cover =
                    imageLinks.thumbnail ||
                    imageLinks.smallThumbnail;

                return cover
                    .replace("http://", "https://")
                    .replace("&edge=curl", "");
            }
        }

        return getFallbackCover(book);

    } catch (error) {

        console.error(
            `Gagal mengambil cover: ${book.title}`,
            error
        );

        return getFallbackCover(book);
    }
}



// ==========================================
// LOAD ALL BOOK COVERS
// ==========================================

// Mengambil sampul secara bertahap agar tidak
// mengirim 100 permintaan API sekaligus.
async function loadBookCovers() {
    const batchSize = 5;

    for (let i = 0; i < products.length; i += batchSize) {
        const batch = products.slice(i, i + batchSize);

        await Promise.all(
            batch.map(async (book) => {
                book.cover = await getBookCover(book);
            })
        );
    }

    console.log("Semua proses pencarian cover selesai.");

    return products;
}


// ==========================================
// GLOBAL VARIABLES
// ==========================================

// Agar dapat digunakan oleh app.js
window.products = products;
window.bookCategories = bookCategories;

// app.js dapat menunggu proses pengambilan sampul
window.productsReady = loadBookCovers();
