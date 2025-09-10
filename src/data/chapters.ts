export interface Chapter {
  id: number;
  title: string;
  description: string;
  route: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Fundamentals' | 'Components' | 'Hooks' | 'Advanced' | 'Ecosystem';
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "React Overview / Prerequisites",
    description: "Welcome to React with logo showcase",
    route: "/chap1",
    difficulty: "Beginner",
    category: "Fundamentals"
  },
  {
    id: 2,
    title: "React Versions and Features",
    description: "Display current React version and features",
    route: "/chap2",
    difficulty: "Beginner",
    category: "Fundamentals"
  },
  {
    id: 3,
    title: "React Installation and Setup",
    description: "Setup confirmation and environment check",
    route: "/chap3",
    difficulty: "Beginner",
    category: "Fundamentals"
  },
  {
    id: 4,
    title: "Comparison: React vs Angular",
    description: "Interactive comparison table",
    route: "/chap4",
    difficulty: "Beginner",
    category: "Fundamentals"
  },
  {
    id: 5,
    title: "React.js (Hello World)",
    description: "Your first React component",
    route: "/chap5",
    difficulty: "Beginner",
    category: "Fundamentals"
  },
  {
    id: 6,
    title: "React Components (Functional + Class)",
    description: "Compare functional and class components",
    route: "/chap6",
    difficulty: "Beginner",
    category: "Components"
  },
  {
    id: 7,
    title: "React State and Props",
    description: "Counter and greeting components",
    route: "/chap7",
    difficulty: "Beginner",
    category: "Components"
  },
  {
    id: 8,
    title: "React State + Props with Hooks",
    description: "Real-time input and greeting updates",
    route: "/chap8",
    difficulty: "Intermediate",
    category: "Hooks"
  },
  {
    id: 9,
    title: "React Component API (Constructor)",
    description: "Class component lifecycle introduction",
    route: "/chap9",
    difficulty: "Intermediate",
    category: "Components"
  },
  {
    id: 10,
    title: "Component Lifecycle",
    description: "useEffect for mount/unmount demo",
    route: "/chap10",
    difficulty: "Intermediate",
    category: "Components"
  },
  {
    id: 11,
    title: "React Forms (Controlled + Uncontrolled)",
    description: "Form handling with state and refs",
    route: "/chap11",
    difficulty: "Intermediate",
    category: "Components"
  },
  {
    id: 12,
    title: "React Forms (Advanced)",
    description: "Form validation and error handling",
    route: "/chap12",
    difficulty: "Intermediate",
    category: "Components"
  },
  {
    id: 13,
    title: "React Conditional Rendering",
    description: "Toggle login/logout states",
    route: "/chap13",
    difficulty: "Beginner",
    category: "Components"
  },
  {
    id: 14,
    title: "Lists, Keys and Fragments",
    description: "Render lists with proper keys",
    route: "/chap14",
    difficulty: "Beginner",
    category: "Components"
  },
  {
    id: 15,
    title: "Lists, Nested Lists",
    description: "Nested categories and items",
    route: "/chap15",
    difficulty: "Intermediate",
    category: "Components"
  },
  {
    id: 16,
    title: "Map and Table",
    description: "JSON data rendering in tables",
    route: "/chap16",
    difficulty: "Intermediate",
    category: "Components"
  },
  {
    id: 17,
    title: "React Hooks (useState)",
    description: "Interactive counter with useState",
    route: "/chap17",
    difficulty: "Beginner",
    category: "Hooks"
  },
  {
    id: 18,
    title: "React Hooks (useEffect)",
    description: "Live timer with useEffect",
    route: "/chap18",
    difficulty: "Intermediate",
    category: "Hooks"
  },
  {
    id: 19,
    title: "React Hooks (useContext)",
    description: "Dark/Light theme switcher",
    route: "/chap19",
    difficulty: "Intermediate",
    category: "Hooks"
  },
  {
    id: 20,
    title: "React Hooks (useReducer)",
    description: "Counter with reducer pattern",
    route: "/chap20",
    difficulty: "Advanced",
    category: "Hooks"
  },
  {
    id: 21,
    title: "React Hooks (useRef)",
    description: "Input focus management",
    route: "/chap21",
    difficulty: "Intermediate",
    category: "Hooks"
  },
  {
    id: 22,
    title: "Flux vs MVC",
    description: "Architecture pattern comparison",
    route: "/chap22",
    difficulty: "Advanced",
    category: "Advanced"
  },
  {
    id: 23,
    title: "React Portals",
    description: "Modal popup with portals",
    route: "/chap23",
    difficulty: "Advanced",
    category: "Advanced"
  },
  {
    id: 24,
    title: "Unit Testing (Jest)",
    description: "Component testing examples",
    route: "/chap24",
    difficulty: "Advanced",
    category: "Ecosystem"
  },
  {
    id: 25,
    title: "Date Picker & Pagination",
    description: "Third-party integration and pagination",
    route: "/chap25",
    difficulty: "Advanced",
    category: "Ecosystem"
  }
];