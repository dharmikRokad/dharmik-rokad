export type ToolNode = {
  id: string;
  label: string;
  children?: ToolNode[];
};

export const TOOLBOX_SECTION = {
  eyebrow: "Toolbox",
  heading: "Every dependency in the widget tree.",
  searchPlaceholder: "Filter stack (e.g. BLoC, Firebase, Next.js)…",
} as const;

export const TOOLBOX_TREE: ToolNode = {
  id: "material-app",
  label: "MaterialApp (DharmikStack)",
  children: [
    {
      id: "flutter-dart",
      label: "Flutter & Dart",
      children: [
    { id: "dart-collections", label: "Dart: Lists, Sets, Maps, Records" },
    { id: "dart-oop", label: "OOP: Inheritance, Mixins, Abstraction, Encapsulation" },
    { id: "dart-async", label: "Async: Futures, Streams, async/await" },
    { id: "isolates", label: "Isolates" },
    { id: "rest-json", label: "REST APIs & JSON parsing" },
    { id: "deep-linking", label: "Deep linking & GoRouter" },
    { id: "custom-paint", label: "CustomPainters & Slivers" },
    { id: "platform-channels", label: "MethodChannels (Android / iOS)" },
  ],
    },
    {
      id: "architecture",
      label: "Architecture",
      children: [
        { id: "clean", label: "Clean Architecture" },
        { id: "mvvm", label: "MVVM" },
        { id: "mvc", label: "MVC" },
      ],
    },
    {
      id: "state",
      label: "State management",
      children: [
        { id: "bloc", label: "BLoC" },
        { id: "provider", label: "Provider" },
        { id: "getx", label: "GetX" },
        { id: "riverpod", label: "Riverpod" },
      ],
    },
    {
      id: "backend",
      label: "Backend & Data",
      children: [
    {
      id: "firebase",
      label: "Firebase (Firestore, Auth, Cloud Functions, Remote Config, Cloud Messaging, Analytics)",
    },
    { id: "supabase", label: "Supabase" },
    { id: "local-db", label: "SQLite & Hive" },
    { id: "node", label: "Node.js (learning: Cloud Functions)" },
    { id: "dart-frog", label: "Dart Frog" },
    { id: "realtime", label: "Real-time: WebSockets, Socket.io" },
  ],
    },
    {
      id: "quality-release",
      label: "Quality & Release",
      children: [
        { id: "crashlytics", label: "Firebase Crashlytics" },
        { id: "play-console", label: "Google Play Console" },
        { id: "app-store", label: "Apple Developer & App Store Connect" },
      ],
    },
    {
      id: "web",
      label: "Web",
      children: [
        { id: "flutter-web", label: "Flutter Web" },
        { id: "nextjs", label: "Next.js (App Router)" },
      ],
    },
    {
      id: "languages",
      label: "Other languages",
      children: [
        { id: "c-cpp", label: "C & C++" },
        { id: "javascript", label: "JavaScript (beginner)" },
        { id: "swiftui", label: "SwiftUI" },
      ],
    },
    {
      id: "tooling",
      label: "Tooling",
      children: [
    { id: "git", label: "Git, GitHub & Bitbucket" },
    { id: "ci-cd", label: "CI/CD (GitHub Actions)" },
    { id: "postman", label: "Postman" },
    { id: "editors", label: "VS Code & Android Studio" },
    { id: "antigravity", label: "Antigravity" },
    { id: "claude-code", label: "Claude Code" },
  ],
    },
  ],
};