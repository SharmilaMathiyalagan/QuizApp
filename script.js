function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const allQuestions = [
    {
        question: "Which data structure uses LIFO (Last In First Out)?",
        answers: [
            {text: "Queue", correct: false},
            {text: "Stack", correct: true},
            {text: "Tree", correct: false},
            {text: "Graph", correct: false},
        ]
    },
    {
        question: "Which SQL keyword is used to sort the result-set?",
        answers: [
            {text: "SORT", correct: false},
            {text: "ORDER BY", correct: true},
            {text: "GROUP BY", correct: false},
            {text: "ASCENDING", correct: false},
        ]
    },
    {
        question: "Which of the following is NOT an operating system?",
        answers: [
            {text: "Linux", correct: false},
            {text: "Windows", correct: false},
            {text: "Oracle", correct: true},
            {text: "macOS", correct: false},
        ]
    },
    {
        question: "Which protocol is used for secure communication over the internet?",
        answers: [
            {text: "HTTP", correct: false},
            {text: "HTTPS", correct: true},
            {text: "FTP", correct: false},
            {text: "SMTP", correct: false},
        ]
    },
    {
        question: "In DBMS, which normal form eliminates transitive dependency?",
        answers: [
            {text: "1NF", correct: false},
            {text: "2NF", correct: false},
            {text: "3NF", correct: true},
            {text: "BCNF", correct: false},
        ]
    },
    {
        question: "Which scheduling algorithm is used in time-sharing systems?",
        answers: [
            {text: "FCFS", correct: false},
            {text: "Round Robin", correct: true},
            {text: "SJF", correct: false},
            {text: "Priority", correct: false},
        ]
    },
    {
        question: "Which of the following is a NoSQL database?",
        answers: [
            {text: "MySQL", correct: false},
            {text: "MongoDB", correct: true},
            {text: "Oracle", correct: false},
            {text: "PostgreSQL", correct: false},
        ]
    },
    {
        question: "Which symbol is used for single-line comments in Java?",
        answers: [
            {text: "//", correct: true},
            {text: "#", correct: false},
            {text: "/* */", correct: false},
            {text: "--", correct: false},
        ]
    },
    {
        question: "Which data structure is used in BFS algorithm?",
        answers: [
            {text: "Stack", correct: false},
            {text: "Queue", correct: true},
            {text: "Heap", correct: false},
            {text: "Tree", correct: false},
        ]
    },
    {
        question: "What is the time complexity of binary search?",
        answers: [
            {text: "O(n)", correct: false},
            {text: "O(log n)", correct: true},
            {text: "O(n log n)", correct: false},
            {text: "O(1)", correct: false},
        ]
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answers: [
            {text: "<a>", correct: true},
            {text: "<link>", correct: false},
            {text: "<href>", correct: false},
            {text: "<url>", correct: false},
        ]
    },
    {
        question: "Which of these is not an OOP concept?",
        answers: [
            {text: "Encapsulation", correct: false},
            {text: "Polymorphism", correct: false},
            {text: "Abstraction", correct: false},
            {text: "Compilation", correct: true},
        ]
    },
    {
        question: "Which port does HTTP use by default?",
        answers: [
            {text: "21", correct: false},
            {text: "25", correct: false},
            {text: "80", correct: true},
            {text: "443", correct: false},
        ]
    },
    {
        question: "In Java, which keyword is used to inherit a class?",
        answers: [
            {text: "super", correct: false},
            {text: "extends", correct: true},
            {text: "this", correct: false},
            {text: "implements", correct: false},
        ]
    },
    {
        question: "Which data structure is used in recursion?",
        answers: [
            {text: "Queue", correct: false},
            {text: "Stack", correct: true},
            {text: "Heap", correct: false},
            {text: "Graph", correct: false},
        ]
    },
    {
        question: "What does ACID stand for in DBMS?",
        answers: [
            {text: "Atomicity, Consistency, Isolation, Durability", correct: true},
            {text: "Accuracy, Clarity, Integrity, Data", correct: false},
            {text: "Access, Control, Index, Data", correct: false},
            {text: "None of the above", correct: false},
        ]
    },
    {
        question: "Which searching algorithm works on sorted data?",
        answers: [
            {text: "Linear Search", correct: false},
            {text: "Binary Search", correct: true},
            {text: "DFS", correct: false},
            {text: "BFS", correct: false},
        ]
    },
    {
        question: "Which layer of OSI model deals with IP addressing?",
        answers: [
            {text: "Application", correct: false},
            {text: "Transport", correct: false},
            {text: "Network", correct: true},
            {text: "Data Link", correct: false},
        ]
    },
    {
        question: "Which language is used for web styling?",
        answers: [
            {text: "HTML", correct: false},
            {text: "CSS", correct: true},
            {text: "Python", correct: false},
            {text: "Java", correct: false},
        ]
    },
    {
        question: "Which of the following is an example of cloud computing?",
        answers: [
            {text: "Google Drive", correct: true},
            {text: "MS Word", correct: false},
            {text: "Notepad", correct: false},
            {text: "Paint", correct: false},
        ]
    },
    {
        question: "Which algorithm is used for page replacement?",
        answers: [
            {text: "FIFO", correct: true},
            {text: "Binary Search", correct: false},
            {text: "Merge Sort", correct: false},
            {text: "DFS", correct: false},
        ]
    },
    {
        question: "Which company developed Java?",
        answers: [
            {text: "Microsoft", correct: false},
            {text: "Sun Microsystems", correct: true},
            {text: "Google", correct: false},
            {text: "IBM", correct: false},
        ]
    },
    {
        question: "Which of the following is NOT a primary key property?",
        answers: [
            {text: "Unique", correct: false},
            {text: "Nullable", correct: true},
            {text: "Not Null", correct: false},
            {text: "Identifies records", correct: false},
        ]
    },
    {
        question: "Which sorting algorithm has O(n^2) complexity in worst case?",
        answers: [
            {text: "Quick Sort", correct: false},
            {text: "Merge Sort", correct: false},
            {text: "Bubble Sort", correct: true},
            {text: "Heap Sort", correct: false},
        ]
    },
    {
        question: "Which protocol is used to send emails?",
        answers: [
            {text: "HTTP", correct: false},
            {text: "SMTP", correct: true},
            {text: "IMAP", correct: false},
            {text: "FTP", correct: false},
        ]
    },
    {
        question: "Which is the default access modifier in Java?",
        answers: [
            {text: "public", correct: false},
            {text: "private", correct: false},
            {text: "default (package-private)", correct: true},
            {text: "protected", correct: false},
        ]
    },
    {
        question: "Which is the fastest data structure for searching?",
        answers: [
            {text: "Array", correct: false},
            {text: "Hash Table", correct: true},
            {text: "Linked List", correct: false},
            {text: "Stack", correct: false},
        ]
    },
    {
        question: "Which protocol is used for file transfer?",
        answers: [
            {text: "FTP", correct: true},
            {text: "SMTP", correct: false},
            {text: "HTTP", correct: false},
            {text: "IMAP", correct: false},
        ]
    },
    {
        question: "Which is NOT a type of software testing?",
        answers: [
            {text: "Unit Testing", correct: false},
            {text: "Integration Testing", correct: false},
            {text: "System Testing", correct: false},
            {text: "Execution Testing", correct: true},
        ]
    },
    {
        question: "Which keyword is used in SQL to remove a table?",
        answers: [
            {text: "DELETE", correct: false},
            {text: "DROP", correct: true},
            {text: "REMOVE", correct: false},
            {text: "TRUNCATE", correct: false},
        ]
    },
    {
        question: "Which algorithm is used for finding Minimum Spanning Tree?",
        answers: [
            {text: "Dijkstra", correct: false},
            {text: "Kruskal", correct: true},
            {text: "Binary Search", correct: false},
            {text: "DFS", correct: false},
        ]
    },
    {
        question: "Which type of memory is volatile?",
        answers: [
            {text: "ROM", correct: false},
            {text: "RAM", correct: true},
            {text: "Flash", correct: false},
            {text: "Hard Disk", correct: false},
        ]
    },
    {
        question: "Which is NOT a NoSQL database?",
        answers: [
            {text: "MongoDB", correct: false},
            {text: "Cassandra", correct: false},
            {text: "MySQL", correct: true},
            {text: "Redis", correct: false},
        ]
    },
    {
        question: "Which algorithm uses divide and conquer?",
        answers: [
            {text: "Merge Sort", correct: true},
            {text: "Bubble Sort", correct: false},
            {text: "Selection Sort", correct: false},
            {text: "Linear Search", correct: false},
        ]
    },
    {
        question: "Which HTTP method is used to update data?",
        answers: [
            {text: "GET", correct: false},
            {text: "POST", correct: false},
            {text: "PUT", correct: true},
            {text: "DELETE", correct: false},
        ]
    },
    {
        question: "Which type of key is used to uniquely identify a record in DBMS?",
        answers: [
            {text: "Candidate Key", correct: false},
            {text: "Foreign Key", correct: false},
            {text: "Primary Key", correct: true},
            {text: "Super Key", correct: false},
        ]
    },
    {
        question: "Which scheduling algorithm gives minimum average waiting time?",
        answers: [
            {text: "FCFS", correct: false},
            {text: "SJF", correct: true},
            {text: "Round Robin", correct: false},
            {text: "Priority", correct: false},
        ]
    },
    {
        question: "Which one is NOT a type of computer network?",
        answers: [
            {text: "LAN", correct: false},
            {text: "WAN", correct: false},
            {text: "PAN", correct: false},
            {text: "SANIT", correct: true},
        ]
    },
    {
        question: "Which Java collection does not allow duplicates?",
        answers: [
            {text: "List", correct: false},
            {text: "Set", correct: true},
            {text: "Map", correct: false},
            {text: "Queue", correct: false},
        ]
    },
    {
        question: "Which of the following is NOT an example of middleware?",
        answers: [
            {text: "Database Drivers", correct: false},
            {text: "Application Servers", correct: false},
            {text: "Operating System", correct: true},
            {text: "Message Brokers", correct: false},
        ]
    },
    {
        question: "Which command is used to see current directory in Linux?",
        answers: [
            {text: "ls", correct: false},
            {text: "pwd", correct: true},
            {text: "cd", correct: false},
            {text: "dir", correct: false},
        ]
    },
    {
        question: "Which programming paradigm does Java support?",
        answers: [
            {text: "Object-Oriented", correct: true},
            {text: "Functional Only", correct: false},
            {text: "Procedural Only", correct: false},
            {text: "Logical", correct: false},
        ]
    },
    {
        question: "Which OSI layer ensures reliable delivery of packets?",
        answers: [
            {text: "Network", correct: false},
            {text: "Transport", correct: true},
            {text: "Data Link", correct: false},
            {text: "Session", correct: false},
        ]
    },
    {
        question: "Which keyword is used to handle exceptions in Java?",
        answers: [
            {text: "catch", correct: true},
            {text: "error", correct: false},
            {text: "final", correct: false},
            {text: "thrower", correct: false},
        ]
    },
    {
        question: "Which algorithm is used for searching in a binary search tree?",
        answers: [
            {text: "DFS", correct: true},
            {text: "BFS", correct: false},
            {text: "Dynamic Programming", correct: false},
            {text: "Greedy", correct: false},
        ]
    },
    {
        question: "Which storage is the fastest?",
        answers: [
            {text: "SSD", correct: false},
            {text: "Cache", correct: true},
            {text: "HDD", correct: false},
            {text: "RAM", correct: false},
        ]
    },
    {
        question: "Which of these is NOT a type of software model?",
        answers: [
            {text: "Waterfall", correct: false},
            {text: "Agile", correct: false},
            {text: "Spiral", correct: false},
            {text: "Circular Queue", correct: true},
        ]
    },
    {
        question: "Which layer is responsible for encryption in OSI model?",
        answers: [
            {text: "Presentation", correct: true},
            {text: "Application", correct: false},
            {text: "Transport", correct: false},
            {text: "Network", correct: false},
        ]
    }
];

const questions = shuffle([...allQuestions]).slice(0, 10);

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerText = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    questionElement.innerText = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn");
        if (answer.correct) button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true; 
    });

    nextButton.style.display = "block";
}


function showScore() {
    resetState();
    questionElement.innerText = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerText = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) showQuestion();
    else showScore();
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) handleNextButton();
    else startQuiz();
});

startQuiz();













