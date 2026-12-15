import { useCallback } from "react";
import { useLanguage } from "../../../../../i18n/LanguageProvider";
import { useGame } from "../../../GameProvider/GameProvider";

export const useGameOverlay = () => {
    const { t } = useLanguage();
    const { status, score } = useGame();

    const getState = useCallback(() => {
        switch (status) {
            case 'over':
                return {
                    icon: '✕',
                    header1: t('runComplete'),
                    header2: t('gameOverTitle'),
                    header3: t('scorePoints', { score }),
                    actionText: t('playAgain')
                };
            case 'paused':
                return {
                    icon: 'Ⅱ',
                    header1: t('takeABreak'),
                    header2: t('pausedTitle'),
                    header3: t('runWaiting'),
                    actionText: t('resumeGame')
                };
            default:
                return {
                    icon: '↗',
                    header1: t('readyWhenYouAre'),
                    header2: t('letsPlay'),
                    header3: t('pressStart'),
                    actionText: t('startGame')
                };
        }
    }, [status, score, t]);

    return getState();
}