import SiteHeader from '../../components/SiteHeader';
import Stylist from '../../components/Stylist';

export const metadata = {
  title: 'Virtual bridal stylist — Shrungaar AI',
  description: 'Answer a few optional questions and get three complete Indian bridal looks to customise. Free.',
  alternates: { canonical: '/stylist' },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <h1>Your bridal stylist</h1>
        <p>Every question is optional. The looks follow your choices, never rules about what your skin tone or body shape “should” wear.</p>
        <Stylist />
      </main>
    </>
  );
}
