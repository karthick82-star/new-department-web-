import PageHero from '../components/UI/PageHero';
import ContributorsSection from '../components/About/ContributorsSection';
import SeoHead from '../components/SEO/SeoHead';

export default function ContributorsPage() {
  return (
    <>
      <SeoHead
        title="Website Contributors | Erode Arts Cyber Security Department"
        description="Student contributors from the 2022, 2023, 2024, and 2025 batches of the Cyber Security Department at Erode Arts and Science College (EASC), Erode."
        keywords="Erode Arts Cyber Security Contributors, EASC Cyber Security Student Developers, B.Sc Cyber Security Erode"
        path="/contributors"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contributors', to: '/contributors' },
        ]}
      />

      <PageHero
        badge="Student Community"
        title="Website Contributors"
        subtitle="Recognizing student contributors across the 2022, 2023, 2024, and 2025 academic cohorts."
      />

      <ContributorsSection />
    </>
  );
}
