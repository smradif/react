import { useEffect } from 'react';
import { HomePage } from './components/Home/HomePage';
import { Ambient } from './components/Ambient/Ambient';
import { Header } from './components/Header';
import { GameLayout } from './components/GameLayout';

export default () => {
  useEffect(() => {
    // conditionally import variables
    import('./styles/variables.scss');
  }, []);
  return (
    <HomePage>
      <Ambient />
      <Header />
      <GameLayout />
    </HomePage>
  );
}