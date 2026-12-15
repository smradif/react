import { Button } from '../../../../common/Button/Button';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import { useGame } from '../../GameProvider/GameProvider';
import { Dropdown } from '../../../../common/Dropdown';
import { BoardSizeOptions, SpeadOptions } from '../../constants';
import { useGamePanelBottom } from './useGamePanelBottom';
import styles from './GamePanelBottom.module.scss';

export const GamePanelBottom: React.FC = () => {
    const { t } = useLanguage();
    const {
        size,
        speed,
        changeSize,
        reset
    } = useGame();
    const { handleSoundClick, handlePlayClick, handleSpeedChange, getSoundState, getStatusState } = useGamePanelBottom();
    const { text, icon } = getSoundState();
    const action = getStatusState();

    return (
        <div className={styles.panelBottom}>
            <div className={styles.settings}>
                <label className={styles.selectWrap}><span>{t('grid')}</span>
                    <Dropdown name="size-selector" value={size} onChange={changeSize} title={t('boardSize')} options={BoardSizeOptions}></Dropdown>
                </label>
                <label className={styles.selectWrap}><span>{t('pace')}</span>
                    <Dropdown name="speed-selector" value={speed} onChange={handleSpeedChange} title={t('gameSpeed')} options={SpeadOptions(t)}></Dropdown>
                </label>
            </div>
            <div className={styles.actions}>
                <Button
                    type='icon'
                    title={text}
                    onClick={handleSoundClick}
                >{icon}
                </Button>
                <Button
                    type='ghost'
                    title={action}
                    onClick={handlePlayClick}>
                    {action}
                </Button>
                <Button
                    type='primary'
                    title={t('restart')}
                    onClick={reset}>
                    {t('restart')} <span>↻</span>
                </Button>
            </div>
        </div>
    )
}