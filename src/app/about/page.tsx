import SiteHeader from '../../components/SiteHeader';

export const metadata = {
  title: 'About — Shrungaar AI',
  description: 'A note from Rachna Lende, founder of Shrungaar AI, and how to reach us.',
  alternates: { canonical: '/about' },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <h1>About Shrungaar AI</h1>
        <h2>A note from our founder</h2>
        <p>{"Dear bride-to-be, and everyone dressing for someone you love,"}</p>
        <p>{"What we wear at a wedding carries so much: a mother’s saree, a region’s weave, the jewellery a family has saved for. Every bride deserves to see herself in it, whatever her shade, height or shape."}</p>
        <p>{"I made Shrungaar AI to celebrate that beauty and the many traditions of India. I hope it helps you feel like the most yourself on the day that matters."}</p>
        <p>{"With love and blessings,"}</p>
        <p><strong>Rachna Lende</strong><br />Founder</p>
        <h2>Help and payments</h2>
        <p>{"Shrungaar AI is free today and takes no payments. If you ever see a charge in our name, or need any help, write to support@shrungaarai.in. Please do not send card numbers, PINs or OTPs."}</p>
        <p><a href="mailto:support@shrungaarai.in">support@shrungaarai.in</a></p>
      </main>
    </>
  );
}
