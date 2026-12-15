import { useCallback } from 'react';
import { Button } from '../../../../../common/Button/Button';
import { useLanguage } from '../../../../../i18n/LanguageProvider';
import { useGame } from '../../../GameProvider/GameProvider';
import styles from './GameOverlay.module.scss';

export const GameOverlay = () => {
    const { t } = useLanguage();
    const { status, score, setStatus, reset } = useGame();

    const handleStatusClick = useCallback(() => {
        reset();
        setStatus('playing')
    }, [status])

    return (
        <div className={styles.gameOverlay}>
            <div className={styles.overlayOrb}>{status === 'over' ? '✕' : status === 'paused' ? 'Ⅱ' : '↗'}</div>
            <p className={styles.overlayKicker}>{status === 'over' ? t('runComplete') : status === 'paused' ? t('takeABreak') : t('readyWhenYouAre')}</p>
            <h2>{status === 'over' ? t('gameOverTitle') : status === 'paused' ? t('pausedTitle') : t('letsPlay')}</h2>
            <p>{status === 'over' ? t('scorePoints', { score }) : status === 'paused' ? t('runWaiting') : t('pressStart')}</p>
            <Button
                type='primary'
                title={status === 'over' ? t('playAgain') : status === 'paused' ? t('resumeGame') : t('startGame')}
                onClick={handleStatusClick}>{status === 'over' ? t('playAgain') : status === 'paused' ? t('resumeGame') : t('startGame')} ↗</Button>
        </div>
    )
}