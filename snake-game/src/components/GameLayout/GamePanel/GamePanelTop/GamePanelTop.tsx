import { useCallback } from 'react';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { useGame } from '../../GameProvider/GameProvider';
import styles from './GamePanelTop.module.scss';

export const GamePanelTop: React.FC = () => {
    const { t } = useLanguage();
    const { score, best, status } = useGame();

    const getStatusText = useCallback(() => {
        switch (status) {
            case 'playing':
                return t('inGame');
            case 'paused':
                return t('paused');
            case 'over':
                return t('gameOver');
            default:
                return t('readyToPlay');
        }
    }, [status])
    
    return (
        <div className={styles.panelTop}>
            <div className={styles.panelTitle}>
                <span className={styles.statusDot} />
                <span>{getStatusText()}</span>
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