import { SiteNav } from "@/components/shared/site-nav";
import { ProfilePage } from "@/features/profile/profile-page";

export default function page() {
  return (
    <>
      <SiteNav />
      <ProfilePage />
    </>
  );
}
