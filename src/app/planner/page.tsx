import Planner from '../../components/Planner';
import SiteHeader from '../../components/SiteHeader';

export const metadata = {
  title: 'Wedding outfit planner — Shrungaar AI',
  description: 'Give every wedding occasion a look, see your colour palette and count down to the day. Free.',
  alternates: { canonical: '/planner' },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <h1>Wedding outfit planner</h1>
        <Planner />
      </main>
    </>
  );
}
