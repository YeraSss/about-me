import "./globals.css";

export const metadata = {
  title: "Yerassyl Saparbekov · AI/ML Engineer",
  description: "AI/ML engineer in Astana: LLM fine-tuning, RAG, evaluation and teaching. Built with Claude Code.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
