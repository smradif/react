import { useCallback } from 'react';
import { Button } from '../../../../../common/Button/Button';
import { useLanguage } from '../../../../../i18n/LanguageProvider';
import { useGame } from '../../../GameProvider/GameProvider';
import { useGameOverlay } from './useGameOverlay';
import styles from './GameOverlay.module.scss';

interface Props {
    visible: boolean;
}

export const GameOverlay: React.FC<Props> = ({ visible }) => {
    const { status, setStatus, reset } = useGame();
    const { icon, header1, header2, header3, actionText } = useGameOverlay();

    const handleStatusClick = useCallback(() => {
        reset();
        setStatus('playing')
    }, [status])

    if (!visible) {
        return null;
    }
    return (
        <div className={styles.gameOverlay} data-testid="gameoverlay-testid">
            <div className={styles.overlayOrb}>{icon}</div>
            <p className={styles.overlayKicker}>{header1}</p>
            <h2>{header2}</h2>
            <p>{header3}</p>
            <Button
                type='primary'
                title={actionText}
                onClick={handleStatusClick}>{actionText} ↗</Button>
        </div>
    )
}