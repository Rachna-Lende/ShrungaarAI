import SiteHeader from '../../components/SiteHeader';

export const metadata = {
  title: 'Privacy — Shrungaar AI',
  description: 'What Shrungaar AI stores and where.',
  alternates: { canonical: '/privacy' },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <h1>Privacy</h1>
        <p>There are no accounts, and we do not ask for your photograph.</p>
        <p>Your saved looks, jewellery adjustments, wedding date, occasion plan and light or dark setting are kept in this browser only. Clearing your browser data deletes them.</p>
        <p>A share link contains only the names of the model, outfit and jewellery pieces. A share picture is made on your device and goes only where you send it.</p>
        <p>The site is hosted on Vercel, which processes ordinary request information such as your IP address in order to deliver pages.</p>
        <p>We use Google Analytics to count visits and see which pages are used. Google sets cookies for this and receives information such as the pages viewed, your device and your approximate location.</p>
        <p>Questions about privacy? Write to <a href="mailto:rachna.lende@gmail.com">rachna.lende@gmail.com</a>.</p>
      </main>
    </>
  );
}
