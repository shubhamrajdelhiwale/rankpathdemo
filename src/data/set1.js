// src/data/set1.js
// UPSC Prelims Full Mock Test 2025 - Set 1 (with section-wise marks)

const set1 = {
    id: 1,
    title: "UPSC Prelims Full Mock Test 2025 - Set 1",

    // Default marks (used if section doesn’t have custom ones)
    defaultPositiveMark: 2,
    defaultNegativeMark: -0.5,
    defaultNoAttemptMark: 0,

    sections: [
        // 🟢 GENERAL KNOWLEDGE
        {
            key: "gk",
            title: "General Knowledge",
            positiveMark: 2,
            negativeMark: -0.5,
            noAttemptMark: 0,
            questions: [
                { id: "gk-1", text: "Who is the current President of India?", options: ["A. Ram Nath Kovind", "B. Droupadi Murmu", "C. Pratibha Patil", "D. Pranab Mukherjee"], correctAnswer: 1, image: null },
                { id: "gk-2", text: "The capital of France is?", options: ["A. London", "B. Paris", "C. Rome", "D. Berlin"], correctAnswer: 1, image: null },
                { id: "gk-3", text: "Which river is known as the 'Sorrow of Bihar'?", options: ["A. Ganga", "B. Kosi", "C. Yamuna", "D. Gandak"], correctAnswer: 1, image: null },
                { id: "gk-4", text: "Who wrote the Indian National Anthem?", options: ["A. Rabindranath Tagore", "B. Bankim Chandra Chatterjee", "C. Sarojini Naidu", "D. Mahatma Gandhi"], correctAnswer: 0, image: null },
                { id: "gk-5", text: "In which year did India gain independence?", options: ["A. 1942", "B. 1945", "C. 1947", "D. 1950"], correctAnswer: 2, image: null },
                { id: "gk-6", text: "Which planet is known as the Red Planet?", options: ["A. Earth", "B. Mars", "C. Jupiter", "D. Venus"], correctAnswer: 1, image: null },
                { id: "gk-7", text: "Who was the first Prime Minister of India?", options: ["A. Jawaharlal Nehru", "B. Sardar Patel", "C. Indira Gandhi", "D. Rajendra Prasad"], correctAnswer: 0, image: null },
                { id: "gk-8", text: "Which is the largest state in India by area?", options: ["A. Madhya Pradesh", "B. Maharashtra", "C. Rajasthan", "D. Uttar Pradesh"], correctAnswer: 2, image: null },
                { id: "gk-9", text: "The currency of Japan is?", options: ["A. Yuan", "B. Yen", "C. Won", "D. Dollar"], correctAnswer: 1, image: null },
                { id: "gk-10", text: "Which Indian scientist developed the missile 'Agni'?", options: ["A. C.V. Raman", "B. Dr. APJ Abdul Kalam", "C. Homi Bhabha", "D. Vikram Sarabhai"], correctAnswer: 1, image: null },
                { id: "gk-11", text: "Who discovered the sea route to India?", options: ["A. Marco Polo", "B. Vasco da Gama", "C. Columbus", "D. Magellan"], correctAnswer: 1, image: null },
                { id: "gk-12", text: "Which city is known as the 'Pink City'?", options: ["A. Jaipur", "B. Jodhpur", "C. Udaipur", "D. Bikaner"], correctAnswer: 0, image: null },
                { id: "gk-13", text: "Who founded the Indian National Congress?", options: ["A. A.O. Hume", "B. Bal Gangadhar Tilak", "C. Dadabhai Naoroji", "D. Lala Lajpat Rai"], correctAnswer: 0, image: null },
                { id: "gk-14", text: "Which country shares the longest border with India?", options: ["A. Nepal", "B. Bangladesh", "C. China", "D. Pakistan"], correctAnswer: 1, image: null },
                { id: "gk-15", text: "What is the national flower of India?", options: ["A. Rose", "B. Lotus", "C. Sunflower", "D. Lily"], correctAnswer: 1, image: null },
                { id: "gk-16", text: "Where is the headquarters of ISRO?", options: ["A. Mumbai", "B. Chennai", "C. Bengaluru", "D. Delhi"], correctAnswer: 2, image: null },
                { id: "gk-17", text: "Which festival is known as the 'Festival of Lights'?", options: ["A. Holi", "B. Diwali", "C. Baisakhi", "D. Dussehra"], correctAnswer: 1, image: null },
                { id: "gk-18", text: "Who wrote the book 'Discovery of India'?", options: ["A. Gandhi", "B. Nehru", "C. Tagore", "D. Patel"], correctAnswer: 1, image: null },
                { id: "gk-19", text: "Which Indian state has the longest coastline?", options: ["A. Kerala", "B. Gujarat", "C. Maharashtra", "D. Tamil Nadu"], correctAnswer: 1, image: null },
                { id: "gk-20", text: "When was the Constitution of India adopted?", options: ["A. 26 Jan 1950", "B. 26 Nov 1949", "C. 15 Aug 1947", "D. 2 Oct 1950"], correctAnswer: 1, image: null },
                { id: "gk-21", text: "Which mountain range separates Europe from Asia?", options: ["A. Alps", "B. Ural", "C. Andes", "D. Rockies"], correctAnswer: 1, image: null },
                { id: "gk-22", text: "The Nobel Prize is awarded in which city?", options: ["A. Oslo", "B. Stockholm", "C. Paris", "D. London"], correctAnswer: 1, image: null },
                { id: "gk-23", text: "Which gas is most abundant in Earth's atmosphere?", options: ["A. Oxygen", "B. Nitrogen", "C. Carbon dioxide", "D. Argon"], correctAnswer: 1, image: null },
                { id: "gk-24", text: "Who was known as the 'Iron Man of India'?", options: ["A. Nehru", "B. Sardar Patel", "C. Gandhi", "D. Bose"], correctAnswer: 1, image: null },
                { id: "gk-25", text: "Which state is famous for the 'Sun Temple'?", options: ["A. Odisha", "B. Gujarat", "C. Tamil Nadu", "D. Bihar"], correctAnswer: 0, image: null }
            ],
        },

        // 🔵 MATHEMATICS
        {
            key: "maths",
            title: "Mathematics",
            positiveMark: 2,
            negativeMark: -0.5,
            noAttemptMark: 0,
            questions: [
                { id: "m-1", text: "If x² - 5x + 6 = 0, then x equals?", options: ["A. 2 or 3", "B. 1 or 6", "C. -2 or -3", "D. None"], correctAnswer: 0, image: null },
                { id: "m-2", text: "What is the square root of 144?", options: ["A. 10", "B. 11", "C. 12", "D. 13"], correctAnswer: 2, image: null },
                { id: "m-3", text: "Simplify: 15% of 200", options: ["A. 25", "B. 20", "C. 30", "D. 35"], correctAnswer: 2, image: null },
                { id: "m-4", text: "What is 3/4 of 80?", options: ["A. 40", "B. 50", "C. 60", "D. 70"], correctAnswer: 2, image: null },
                { id: "m-5", text: "What is the value of π (approx)?", options: ["A. 2.12", "B. 3.14", "C. 4.13", "D. 3.41"], correctAnswer: 1, image: null },
                { id: "m-6", text: "If 5x = 20, find x.", options: ["A. 4", "B. 5", "C. 10", "D. 20"], correctAnswer: 0, image: null },
                { id: "m-7", text: "Find the average of 10, 20, 30, 40, 50.", options: ["A. 20", "B. 30", "C. 40", "D. 50"], correctAnswer: 1, image: null },
                { id: "m-8", text: "If a triangle has sides 3, 4, 5, then its type is?", options: ["A. Equilateral", "B. Isosceles", "C. Right-angled", "D. Scalene"], correctAnswer: 2, image: null },
                { id: "m-9", text: "What is (25)²?", options: ["A. 525", "B. 600", "C. 625", "D. 700"], correctAnswer: 2, image: null },
                { id: "m-10", text: "What is 1/2 + 1/3?", options: ["A. 5/6", "B. 2/5", "C. 3/5", "D. 1/5"], correctAnswer: 0, image: null },
                { id: "m-11", text: "Simplify: (3x + 2x) =", options: ["A. 5x", "B. 6x", "C. 7x", "D. 8x"], correctAnswer: 0, image: null },
                { id: "m-12", text: "The perimeter of a square with side 6 cm is?", options: ["A. 12 cm", "B. 18 cm", "C. 24 cm", "D. 30 cm"], correctAnswer: 2, image: null },
                { id: "m-13", text: "What is 20% of 250?", options: ["A. 25", "B. 40", "C. 50", "D. 60"], correctAnswer: 2, image: null },
                { id: "m-14", text: "If a = 3, b = 2, find a² + b².", options: ["A. 10", "B. 11", "C. 12", "D. 13"], correctAnswer: 0, image: null },
                { id: "m-15", text: "Find the LCM of 6 and 8.", options: ["A. 12", "B. 18", "C. 24", "D. 30"], correctAnswer: 2, image: null },
                { id: "m-16", text: "The area of a circle with radius 7 cm is?", options: ["A. 77 cm²", "B. 144 cm²", "C. 154 cm²", "D. 176 cm²"], correctAnswer: 2, image: null },
                { id: "m-17", text: "The simple interest on ₹1000 at 5% for 2 years is?", options: ["A. ₹50", "B. ₹100", "C. ₹150", "D. ₹200"], correctAnswer: 1, image: null },
                { id: "m-18", text: "If 3x = 18, x = ?", options: ["A. 3", "B. 4", "C. 5", "D. 6"], correctAnswer: 3, image: null },
                { id: "m-19", text: "Convert 0.75 to fraction.", options: ["A. 1/2", "B. 3/4", "C. 2/3", "D. 4/5"], correctAnswer: 1, image: null },
                { id: "m-20", text: "Find the next number: 2, 4, 8, 16, ?", options: ["A. 20", "B. 24", "C. 32", "D. 36"], correctAnswer: 2, image: null },
                { id: "m-21", text: "If x = 5, find 2x + 3.", options: ["A. 10", "B. 11", "C. 13", "D. 15"], correctAnswer: 2, image: null },
                { id: "m-22", text: "What is 9 × 9?", options: ["A. 72", "B. 81", "C. 90", "D. 99"], correctAnswer: 1, image: null },
                { id: "m-23", text: "The reciprocal of 1/4 is?", options: ["A. 4", "B. 1/2", "C. 1/4", "D. 8"], correctAnswer: 0, image: null },
                { id: "m-24", text: "Simplify: 5² + 3² =", options: ["A. 25", "B. 34", "C. 35", "D. 50"], correctAnswer: 1, image: null },
                { id: "m-25", text: "If perimeter of a rectangle is 20 and breadth = 4, find length.", options: ["A. 4", "B. 6", "C. 8", "D. 10"], correctAnswer: 1, image: null }
            ],
        },

        // 🟠 LOGICAL REASONING
        {
            key: "reasoning",
            title: "Logical Reasoning",
            positiveMark: 2,
            negativeMark: -0.5,
            noAttemptMark: 0,
            questions: [
                { id: "r-1", text: "What comes next in the series: 2, 4, 8, 16, ?", options: ["A. 18", "B. 30", "C. 32", "D. 24"], correctAnswer: 2, image: null },
                { id: "r-2", text: "If ALL = 25 and BALL = 35, then CALL = ?", options: ["A. 45", "B. 40", "C. 35", "D. 30"], correctAnswer: 1, image: null },
                { id: "r-3", text: "Find the odd one out: 2, 3, 5, 7, 9, 11", options: ["A. 9", "B. 7", "C. 5", "D. 11"], correctAnswer: 0, image: null },
                { id: "r-4", text: "If CAT = 24 and DOG = 26, then BAT = ?", options: ["A. 23", "B. 24", "C. 25", "D. 26"], correctAnswer: 0, image: null },
                { id: "r-5", text: "If 1 = 1, 2 = 4, 3 = 9, then 4 = ?", options: ["A. 12", "B. 14", "C. 16", "D. 18"], correctAnswer: 2, image: null },
                { id: "r-6", text: "Rearrange letters of 'RAEHT' to make a word.", options: ["A. HEART", "B. EARTH", "C. HATER", "D. TEACH"], correctAnswer: 1, image: null },
                { id: "r-7", text: "Which is different: Apple, Mango, Banana, Carrot?", options: ["A. Apple", "B. Mango", "C. Banana", "D. Carrot"], correctAnswer: 3, image: null },
                { id: "r-8", text: "Find missing number: 3, 6, 12, 24, ?", options: ["A. 36", "B. 48", "C. 60", "D. 72"], correctAnswer: 1, image: null },
                { id: "r-9", text: "If TABLE is coded as 58, CHAIR as 40, then DESK = ?", options: ["A. 45", "B. 44", "C. 42", "D. 41"], correctAnswer: 1, image: null },
                { id: "r-10", text: "Find the odd one out: Circle, Square, Rectangle, Triangle.", options: ["A. Circle", "B. Square", "C. Rectangle", "D. Triangle"], correctAnswer: 0, image: null },
                { id: "r-11", text: "If 2 + 3 = 13, 3 + 4 = 25, 4 + 5 = ?", options: ["A. 35", "B. 40", "C. 45", "D. 49"], correctAnswer: 3, image: null },
                { id: "r-12", text: "Find next term: A, C, F, J, O, ?", options: ["A. U", "B. V", "C. T", "D. W"], correctAnswer: 1, image: null },
                { id: "r-13", text: "If NORTH is coded as 45678, SOUTH as 92378, then NOS = ?", options: ["A. 459", "B. 493", "C. 497", "D. 439"], correctAnswer: 0, image: null },
                { id: "r-14", text: "Which number is different: 16, 36, 49, 64?", options: ["A. 36", "B. 49", "C. 64", "D. 16"], correctAnswer: 1, image: null },
                { id: "r-15", text: "Find the missing letter: B, D, G, K, P, ?", options: ["A. R", "B. S", "C. T", "D. U"], correctAnswer: 2, image: null },
                { id: "r-16", text: "Which number is next: 1, 1, 2, 3, 5, 8, ?", options: ["A. 11", "B. 12", "C. 13", "D. 15"], correctAnswer: 2, image: null },
                { id: "r-17", text: "If TREE = 84, then LEAF = ?", options: ["A. 32", "B. 40", "C. 42", "D. 44"], correctAnswer: 2, image: null },
                { id: "r-18", text: "Choose related pair: Pen: Write :: Knife: ?", options: ["A. Cut", "B. Eat", "C. Sharp", "D. Draw"], correctAnswer: 0, image: null },
                { id: "r-19", text: "Find the missing number: 6, 11, 21, 41, ?", options: ["A. 71", "B. 81", "C. 91", "D. 101"], correctAnswer: 1, image: null },
                { id: "r-20", text: "In a code, if CAT = 24, DOG = 26, PIG = ?", options: ["A. 30", "B. 32", "C. 34", "D. 36"], correctAnswer: 0, image: null },
                { id: "r-21", text: "Which figure is different: Circle, Sphere, Square, Cube?", options: ["A. Circle", "B. Sphere", "C. Square", "D. Cube"], correctAnswer: 0, image: null },
                { id: "r-22", text: "Find the next term: 5, 10, 20, 40, ?", options: ["A. 60", "B. 70", "C. 80", "D. 90"], correctAnswer: 2, image: null },
                { id: "r-23", text: "Which is the odd word: Monday, Tuesday, April, Friday?", options: ["A. Monday", "B. Tuesday", "C. April", "D. Friday"], correctAnswer: 2, image: null },
                { id: "r-24", text: "Which pair is related: Doctor : Hospital :: Teacher : ?", options: ["A. School", "B. Office", "C. Market", "D. Home"], correctAnswer: 0, image: null },
                { id: "r-25", text: "Which number will complete the series: 10, 20, 40, 80, ?", options: ["A. 100", "B. 120", "C. 160", "D. 200"], correctAnswer: 2, image: null }
            ],

        },

        // 🔴 ENGLISH
        {
            key: "english",
            title: "English",
            positiveMark: 2,
            negativeMark: -0.5,
            noAttemptMark: 0,
            questions: [
                { id: "e-1", text: "Choose the correct antonym of 'abundant'.", options: ["A. Scarce", "B. Plenty", "C. Large", "D. Many"], correctAnswer: 0, image: null },
                { id: "e-2", text: "Select the synonym of 'rapid'.", options: ["A. Slow", "B. Quick", "C. Calm", "D. Gentle"], correctAnswer: 1, image: null },
                { id: "e-3", text: "Identify the correctly spelled word.", options: ["A. Recieve", "B. Receive", "C. Recive", "D. Receeve"], correctAnswer: 1, image: null },
                { id: "e-4", text: "Choose the correct form: He ____ to school daily.", options: ["A. Go", "B. Goes", "C. Gone", "D. Going"], correctAnswer: 1, image: null },
                { id: "e-5", text: "Fill in the blank: She is fond ___ music.", options: ["A. For", "B. Of", "C. With", "D. To"], correctAnswer: 1, image: null },
                { id: "e-6", text: "Find the synonym of 'brave'.", options: ["A. Coward", "B. Bold", "C. Weak", "D. Shy"], correctAnswer: 1, image: null },
                { id: "e-7", text: "Choose the antonym of 'victory'.", options: ["A. Triumph", "B. Success", "C. Defeat", "D. Glory"], correctAnswer: 2, image: null },
                { id: "e-8", text: "Choose the correct article: He bought ___ umbrella.", options: ["A. A", "B. An", "C. The", "D. None"], correctAnswer: 1, image: null },
                { id: "e-9", text: "Select the correct preposition: The cat is ___ the table.", options: ["A. In", "B. On", "C. At", "D. Over"], correctAnswer: 1, image: null },
                { id: "e-10", text: "Choose the correct spelling.", options: ["A. Occurence", "B. Occurrence", "C. Ocurrence", "D. Occurrance"], correctAnswer: 1, image: null },
                { id: "e-11", text: "Change to passive: He writes a letter.", options: ["A. A letter written by him.", "B. A letter was written by him.", "C. A letter is written by him.", "D. A letter has written by him."], correctAnswer: 2, image: null },
                { id: "e-12", text: "Find the synonym of 'angry'.", options: ["A. Happy", "B. Calm", "C. Furious", "D. Cheerful"], correctAnswer: 2, image: null },
                { id: "e-13", text: "Identify the part of speech: 'Quickly'", options: ["A. Noun", "B. Verb", "C. Adverb", "D. Adjective"], correctAnswer: 2, image: null },
                { id: "e-14", text: "Choose the correct tense: I ____ dinner now.", options: ["A. Eat", "B. Ate", "C. Am eating", "D. Have eaten"], correctAnswer: 2, image: null },
                { id: "e-15", text: "Choose the antonym of 'honest'.", options: ["A. True", "B. Faithful", "C. Dishonest", "D. Noble"], correctAnswer: 2, image: null },
                { id: "e-16", text: "Pick the correct sentence.", options: ["A. He do not like tea.", "B. He does not likes tea.", "C. He does not like tea.", "D. He don't like tea."], correctAnswer: 2, image: null },
                { id: "e-17", text: "Find the correct plural of 'child'.", options: ["A. Childs", "B. Children", "C. Childes", "D. Childer"], correctAnswer: 1, image: null },
                { id: "e-18", text: "Choose the synonym of 'begin'.", options: ["A. Start", "B. End", "C. Stop", "D. Close"], correctAnswer: 0, image: null },
                { id: "e-19", text: "Fill in the blank: He has been here ___ morning.", options: ["A. Since", "B. For", "C. At", "D. From"], correctAnswer: 0, image: null },
                { id: "e-20", text: "Identify the adjective: She wore a beautiful dress.", options: ["A. She", "B. Wore", "C. Beautiful", "D. Dress"], correctAnswer: 2, image: null },
                { id: "e-21", text: "Choose the correct indirect speech: He said, 'I am tired.'", options: ["A. He said he was tired.", "B. He said he is tired.", "C. He said that I was tired.", "D. He said he will be tired."], correctAnswer: 0, image: null },
                { id: "e-22", text: "Find the synonym of 'happy'.", options: ["A. Sad", "B. Joyful", "C. Angry", "D. Tired"], correctAnswer: 1, image: null },
                { id: "e-23", text: "Choose the antonym of 'ancient'.", options: ["A. Modern", "B. Old", "C. Aged", "D. Antique"], correctAnswer: 0, image: null },
                { id: "e-24", text: "Select the correct question tag: You are coming, ___?", options: ["A. Aren’t you?", "B. Isn’t you?", "C. Don’t you?", "D. Didn’t you?"], correctAnswer: 0, image: null },
                { id: "e-25", text: "Choose the correctly punctuated sentence.", options: ["A. What a beautiful day!", "B. What a beautiful day?", "C. What a beautiful day.", "D. What a beautiful day,"], correctAnswer: 0, image: null }
            ],

        },
    ],
};

export default set1;
