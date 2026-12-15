import { useCallback } from 'react';
import { Button } from '../../../../common/Button/Button';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import type { Speed } from '../../types';
import styles from './GamePanelBottom.module.scss';
import { useGame } from '../../GameProvider/GameProvider';
import { Dropdown } from '../../../../common/Dropdown';
import { BoardSizeOptions, SpeadOptions } from '../../constants';

export const GamePanelBottom: React.FC = () => {
    const { t } = useLanguage();
    const {
        size,
        speed,
        status,
        sound,
        setSpeed,
        setSound,
        setStatus,
        reset,
        changeSize,
    } = useGame();
    const handleSoundClick = useCallback(() => {
        setSound(!sound)
    }, [sound])

    const handlePlayClick = useCallback(() => {
        setStatus(status === 'playing' ? 'paused' : status === 'paused' || status === 'ready' ? 'playing' : status)
    }, [status])

    const handleRestartClick = useCallback(() => {
        reset();
    }, [])

    return (
        <div className={styles.panelBottom}>
            <div className={styles.settings}>
                <label className={styles.selectWrap}><span>{t('grid')}</span>
                    <Dropdown name="size-selector" value={size} onChange={(e) => changeSize(e.target.value)} title={t('boardSize')} options={BoardSizeOptions}></Dropdown>
                </label>
                <label className={styles.selectWrap}><span>{t('pace')}</span>
                    <Dropdown name="speed-selector" value={speed} onChange={(e) => setSpeed(e.target.value as Speed)} title={t('gameSpeed')} options={SpeadOptions(t)}></Dropdown>
                </label>
            </div>
            <div className={styles.actions}>
                <Button
                    type='icon'
                    title={sound ? t('muteSound') : t('enableSound')}
                    onClick={handleSoundClick}
                >{sound ? '♫' : '♪'}
                </Button>
                <Button
                    type='ghost'
                    title={status === 'playing' ? t('pause') : t('resume')}
                    onClick={handlePlayClick}>
                    {status === 'playing' ? t('pause') : t('resume')}
                </Button>
                <Button
                    type='primary'
                    title={t('restart')}
                    onClick={handleRestartClick}>
                    {t('restart')} <span>↻</span>
                </Button>
            </div>
        </div>
    )
}