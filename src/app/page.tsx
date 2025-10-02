import PostFeed from "@/components/PostFeed/PostFeed";
import Sidebar from "@/components/Sidebar/Sidebar";
import Widgets from "@/components/Widgets/Widgets";

export default function Home() {
  return (
    <div className="text-[#0f1419] min-h-screen max-w-6xl mx-auto  p-3  flex  ">
      <Sidebar />
      <PostFeed />
      <Widgets />
    </div>
  );
}
