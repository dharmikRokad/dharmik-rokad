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
      id: "flutter",
      label: "Flutter & Dart",
      children: [
        { id: "custom-paint", label: "CustomPainter & Slivers" },
        { id: "isolates", label: "Background Isolates" },
        { id: "platform-channels", label: "MethodChannels (Android / iOS)" },
      ],
    },
    {
      id: "state",
      label: "State management",
      children: [
        { id: "bloc", label: "BLoC / Cubit" },
        { id: "provider", label: "Provider" },
        { id: "getx", label: "GetX" },
        { id: "riverpod", label: "Riverpod" },
      ],
    },
    {
      id: "backend",
      label: "Backend & Data",
      children: [
        { id: "dart-frog", label: "Dart Frog" },
        { id: "firebase", label: "Firebase (Auth, Firestore, FCM, RTDB)" },
        { id: "supabase", label: "Supabase (Postgres, Realtime, RLS)" },
        { id: "hive", label: "SQLite & Hive (Offline-first)" },
      ],
    },
    {
      id: "quality",
      label: "Quality & Release",
      children: [
        { id: "crashlytics", label: "Firebase Crashlytics, Sentry" },
        { id: "devtools", label: "Flutter DevTools & Frame Profiling" },
        { id: "fastlane", label: "Play Console & App Store Connect" },
      ],
    },
    {
      id: "web",
      label: "Web",
      children: [
        { id: "flutter-web", label: "Flutter Web" },
        { id: "nextjs", label: "Next.js (App Router)" },
        { id: "tailwind", label: "TypeScript & Tailwind CSS" },
      ],
    },
    {
      id: "tooling",
      label: "Tooling",
      children: [
        { id: "git", label: "Git & GitHub Actions" },
        { id: "figma", label: "Figma handoff" },
        { id: "postman", label: "Postman & OpenAPI" },
        { id: "antigravity", label: "Antigravity" },
        { id: "claude-code", label: "Claude Code" },
      ],
    },
  ],
};
