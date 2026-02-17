import { Scene } from '@/components/Scene';

export default function Home() {
  return (
    <main className="w-full h-full">
      <div data-testid="home-page" style={{ position: 'absolute', zIndex: -1 }}>Home Loaded</div>
      <Scene />
    </main>
  );
}
