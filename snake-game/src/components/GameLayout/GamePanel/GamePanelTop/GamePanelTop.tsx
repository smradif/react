import { useLanguage } from '../../../../i18n/LanguageProvider';
import { useGame } from '../../GameProvider/GameProvider';
import styles from './GamePanelTop.module.scss';

export const GamePanelTop: React.FC = () => {
    const { t } = useLanguage();
    const { score, best, status } = useGame();

    return (
        <div className={styles.panelTop}>
            <div className={styles.panelTitle}>
                <span className={styles.statusDot} />
                <span>{status === 'playing' ? t('inGame') : status === 'paused' ? t('paused') : status === 'over' ? t('gameOver') : t('readyToPlay')}</span>
            </div>
            <div className={styles.stats}>
                <div className={styles.stat}>
                    <span>{t('score')}</span>
                    <strong>{String(score).padStart(3, '0')}</strong>
                </div>
                <div className={styles.stat}>
                    <span>{t('best')}</span>
                    <strong>{String(best).padStart(3, '0')}</strong>
                </div>
            </div>
        </div>
    )
}