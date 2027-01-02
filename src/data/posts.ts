export interface Post {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  lastUpdatedAt?: string;
}

export const posts: Post[] = [
  {
    id: "hardening-vscode-extensions",
    title: "Hardening VS Code extensions",
    description: "My approach to managing VS Code extensions.",
    createdAt: "2026-05-31",
  },
  {
    id: "using-epson-perfection-v39ii-scanner-ubuntu",
    title: "Using the Epson Perfection V39 II scanner on Ubuntu",
    description: "How to install the required software to start scanning files.",
    createdAt: "2026-06-09",
  },
  {
    id: "clearing-kiro-sessions-logs",
    title: "Clearing Kiro sessions and logs on macOS",
    description: "A command to quickly delete all data.",
    createdAt: "2026-09-22",
  },
  {
    id: "most-anticipated-games-2027",
    title: "Most anticipated games of 2027",
    description: "Top 10 most anticipated games and some honorable mentions.",
    createdAt: "2026-12-25",
  },
  {
    id: "top-10-games-played-2026",
    title: "Top 10 games played in 2026",
    description: "The 10 games I enjoyed playing the most in 2026.",
    createdAt: "2027-01-01",
  },
];
