import { useLanguage } from '../../../i18n/LanguageProvider';
import { GamePanelTop } from './GamePanelTop';
import { GamePanelBottom } from './GamePanelBottom';
import { GameProvider } from '../GameProvider/GameProvider';
import { GameBoard } from './GameBoard';
import { GamePad } from './GamePad';
import styles from './GamePanel.module.scss';

export const GamePanel: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section className={styles.gamePanel} aria-label={t('snakeGame')}>
            <GameProvider>
                <GamePanelTop />
                <GameBoard />
                <GamePanelBottom />
                <GamePad />
            </GameProvider>
        </section>
    )
}