import DashboardWrapper from "./DashboardWrapper";
import DashboardContent from "./DashboardContent";

export const metadata = {
  title: "Dashboard | Ashiqur Rahman",
  description: "Private dashboard",
};

export default async function DashboardPage() {
  let dbData = {};
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`, { cache: 'no-store' });
    if (res.ok) {
      dbData = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch data for dashboard:", error);
  }

  return (
    <DashboardWrapper dbData={dbData}>
      <DashboardContent dbData={dbData} />
    </DashboardWrapper>
  );
}
