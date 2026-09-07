export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  category?: string;
  questions: Question[];
}

export const DEFAULT_QUIZZES: Quiz[] = [
  {
    id: "1",
    title: "React Fundamentals",
    description: "Test your knowledge of React components, hooks, JSX, and virtual DOM concepts.",
    category: "Programming",
    questions: [
      {
        id: "101",
        question: "What is React primarily used for?",
        options: [
          "Building interactive user interfaces",
          "Managing server-side databases",
          "Compiling backend microservices",
          "Styling CSS transitions"
        ],
        correctAnswer: 0
      },
      {
        id: "102",
        question: "What does JSX stand for in React?",
        options: [
          "JavaScript XML",
          "Java Syntax Extension",
          "JSON Extra Stream",
          "JavaScript Express"
        ],
        correctAnswer: 0
      },
      {
        id: "103",
        question: "Which React hook is used to manage local component state?",
        options: [
          "useState",
          "useEffect",
          "useContext",
          "useCallback"
        ],
        correctAnswer: 0
      },
      {
        id: "104",
        question: "What hook should you use for side effects such as data fetching or subscriptions?",
        options: [
          "useEffect",
          "useMemo",
          "useRef",
          "useReducer"
        ],
        correctAnswer: 0
      },
      {
        id: "105",
        question: "What is the primary benefit of the Virtual DOM?",
        options: [
          "Minimizing expensive real DOM manipulations through batching and diffing",
          "Allowing direct connection to SQL databases from the browser",
          "Bypassing CSS stylesheet parsing",
          "Eliminating the need for JavaScript engines"
        ],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "2",
    title: "JavaScript ES6+",
    description: "Explore modern JavaScript features including arrows, destructuring, and async/await.",
    category: "Programming",
    questions: [
      {
        id: "201",
        question: "What is a major characteristic of arrow functions?",
        options: [
          "They lexically bind their 'this' context from the surrounding scope",
          "They cannot be passed as arguments to other functions",
          "They automatically execute synchronously inside web workers",
          "They declare global variables automatically"
        ],
        correctAnswer: 0
      },
      {
        id: "202",
        question: "What is the difference between 'let' and 'const'?",
        options: [
          "'const' prevents reassignment of the variable identifier, while 'let' allows it",
          "'let' is function-scoped while 'const' is block-scoped",
          "'const' values can never have modified internal properties or items",
          "'let' cannot be used inside loops"
        ],
        correctAnswer: 0
      },
      {
        id: "203",
        question: "What does object destructuring achieve in JavaScript?",
        options: [
          "Unpacks properties from objects into distinct variables",
          "Deletes an object completely from system memory",
          "Serializes an object into a binary buffer",
          "Freezes an object to prevent changes"
        ],
        correctAnswer: 0
      },
      {
        id: "204",
        question: "Which Promise method resolves when all input promises have resolved?",
        options: [
          "Promise.all()",
          "Promise.race()",
          "Promise.any()",
          "Promise.settle()"
        ],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "3",
    title: "TypeScript Basics",
    description: "Understand static typing, interfaces, generics, and compiler configurations.",
    category: "Programming",
    questions: [
      {
        id: "301",
        question: "What is TypeScript?",
        options: [
          "A typed superset of JavaScript that compiles to plain JavaScript",
          "A new browser runtime replacing Google Chrome V8",
          "A backend database driver for Node.js",
          "A replacement for HTML template tags"
        ],
        correctAnswer: 0
      },
      {
        id: "302",
        question: "Which TypeScript keyword defines the structural shape and contract of an object?",
        options: [
          "interface",
          "package",
          "structure",
          "contract"
        ],
        correctAnswer: 0
      },
      {
        id: "303",
        question: "How do you mark a property as optional in a TypeScript interface?",
        options: [
          "By suffixing the property name with a question mark (?:)",
          "By prefixing the property name with an exclamation mark (!:)",
          "By wrapping the property type in Optional<T>",
          "By setting its default value to undefined"
        ],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "4",
    title: "UI/UX Fundamentals",
    description: "Learn core visual hierarchy, accessibility, and modern responsive design best practices.",
    category: "Design",
    questions: [
      {
        id: "401",
        question: "What does WCAG stand for in web accessibility?",
        options: [
          "Web Content Accessibility Guidelines",
          "World Center for Accessible Graphics",
          "Web Color Analysis Group",
          "Wireless Communication Access Guide"
        ],
        correctAnswer: 0
      },
      {
        id: "402",
        question: "Why is visual hierarchy important in user interface design?",
        options: [
          "It guides the user's attention to key actions and information in order of importance",
          "It forces the website to load faster on cellular networks",
          "It reduces the size of CSS stylesheets",
          "It ensures the layout uses only serif typography"
        ],
        correctAnswer: 0
      }
    ]
  }
];
