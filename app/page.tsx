import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Главная</h1>
      <ul style={{ lineHeight: '1.8' }}>
        <li>
          <Link href="/about">О проекте</Link>
        </li>
        <li>
          <Link href="/blog/nextjs-vvedenie">Введение в Next.js</Link>
        </li>
        <li>
          <Link href="/blog/react-osnovy">Основы React</Link>
        </li>
      </ul>
    </main>
  );
}