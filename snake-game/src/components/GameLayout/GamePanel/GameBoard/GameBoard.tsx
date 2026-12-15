import { useLanguage } from '../../../../i18n/LanguageProvider';
import classNames from 'classnames';
import { useGame } from '../../GameProvider/GameProvider';
import { GameCell } from './GameCell/GameCell';
import { GameOverlay } from './GameOverlay';
import styles from './GameBoard.module.scss';

export const GameBoard = () => {
    const { t } = useLanguage();
    const { size, cells, status, snake } = useGame();

    const head = snake[0]!;
    const edgeDistance = Math.min(head.x, head.y, size - 1 - head.x, size - 1 - head.y);
    const showOverlay = status !== 'playing';

    return (
        <div
            className={classNames(styles.boardFrame, {
                [styles.edgeDanger as string]: edgeDistance <= 0,
                [styles.edgeWarning as string]: edgeDistance <= 1,
            })}
        >
            <div className={styles.board} style={{ '--grid-size': size } as React.CSSProperties} role="grid" aria-label={t('boardGrid', { size })}>
                {cells.map(cell => (<GameCell key={cell.index} cell={cell} />))}
            </div>
            <GameOverlay visible={showOverlay} />

        </div>
    );
}