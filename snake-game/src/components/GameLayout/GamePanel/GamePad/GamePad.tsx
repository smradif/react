import { useLanguage } from '../../../../i18n/LanguageProvider';
import { useGame } from '../../GameProvider/GameProvider';
import { DIRECTIONS } from '../../constants';
import styles from './GamePad.module.scss';

export const GamePad: React.FC = () => {
    const { t } = useLanguage();
    const { turn } = useGame();

    return (
        <div className={styles.mobilePad} aria-label={t('touchControls')}>
            <button onClick={() => turn(DIRECTIONS.ArrowUp)} aria-label={t('moveUp')}>↑</button>
            <div>
                <button onClick={() => turn(DIRECTIONS.ArrowLeft)} aria-label={t('moveLeft')}>←</button>
                <button onClick={() => turn(DIRECTIONS.ArrowDown)} aria-label={t('moveDown')}>↓</button>
                <button onClick={() => turn(DIRECTIONS.ArrowRight)} aria-label={t('moveRight')}>→</button>
            </div>
        </div>
    )
}