import { useCallback } from "react";
import { useLanguage } from "../../../../i18n/LanguageProvider";
import { useGame } from "../../GameProvider/GameProvider";
import type { Speed } from "../../types";

export const useGamePanelBottom = () => {
    const { t } = useLanguage();
    const {
        status,
        sound,
        setSpeed,
        setSound,
        setStatus,
        getStatus
    } = useGame();

    const getSoundState = useCallback(() => {
        if (sound) {
            return { text: t('muteSound'), icon: '♫' };
        }
        return { text: t('enableSound'), icon: '♪' };
    }, [sound, t])

    const getStatusState = useCallback(() => {
        if (status === 'playing') {
            return t('pause')
        }
        return t('resume');
    }, [status, t])

    const handleSoundClick = useCallback(() => {
        setSound(!sound)
    }, [sound])

    const handlePlayClick = useCallback(() => {
        setStatus(getStatus())
    }, [status])

    const handleSpeedChange = useCallback((newSpeed: Speed) => {
        setSpeed(newSpeed)
    }, [])

    return {
        handlePlayClick,
        handleSoundClick,
        handleSpeedChange,
        getSoundState,
        getStatusState
    }
}