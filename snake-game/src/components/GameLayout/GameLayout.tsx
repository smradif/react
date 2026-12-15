import { GameIntro } from './GameIntro';
import { GamePanel } from './GamePanel';
import styles from './GameLayout.module.scss';

export const GameLayout: React.FC = () => {
    return (
        <section className={styles.gameLayout}>
            <GameIntro />
            <GamePanel />
        </section>
    )
}