import { getAllJournalPosts } from "@/lib/journal";
import { BookShell } from "@/components/BookShell";

export default function Home() {
  const journalPosts = getAllJournalPosts();
  return <BookShell journalPosts={journalPosts} />;
}
