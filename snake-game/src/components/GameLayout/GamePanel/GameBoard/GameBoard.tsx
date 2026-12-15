import { useEffect } from 'react';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import classNames from 'classnames';
import { useGame } from '../../GameProvider/GameProvider';
import { GameCell } from './GameCell/GameCell';
import { GameOverlay } from './GameOverlay';
import { DIRECTIONS } from '../../constants';
import styles from './GameBoard.module.scss';

export const GameBoard = () => {
    const { t } = useLanguage();
    const { size, cells, status, snake, setStatus, reset, turn } = useGame();

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
            if (DIRECTIONS[key]) {
                event.preventDefault();
                turn(DIRECTIONS[key]);
            } else if (key === ' ' || key === 'Escape') {
                event.preventDefault();
                setStatus(status === 'playing' ? 'paused' : status === 'paused' || status === 'ready' ? 'playing' : status);
            } else if (key.toLowerCase() === 'r') {
                reset();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [reset, turn]);

    const head = snake[0]!;
    const edgeDistance = Math.min(head.x, head.y, size - 1 - head.x, size - 1 - head.y);
    return (
        <div
            className={classNames(styles.boardFrame, {
                [styles.edgeDanger as string]: edgeDistance <= 0,
                [styles.edgeWarning as string]: edgeDistance <= 1,
            })}
        >
            <div className={styles.board} style={{ '--grid-size': size } as React.CSSProperties} role="grid" aria-label={t('boardGrid', { size })}>
                {cells.map(cell => (<GameCell cell={cell} />))}
            </div>
            {status !== 'playing' && (<GameOverlay />
            )}
        </div>
    );
}