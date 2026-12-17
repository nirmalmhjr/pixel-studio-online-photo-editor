import { SiteNav } from "@/components/shared/site-nav";
import { FeedPage } from "@/features/feeds/feed-page";

export default function page() {
  return (
    <>
      <SiteNav />
      <FeedPage />
    </>
  );
}
