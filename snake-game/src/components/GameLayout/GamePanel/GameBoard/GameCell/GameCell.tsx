import classNames from 'classnames';
import { useLanguage } from '../../../../../i18n/LanguageProvider';
import { useGame } from '../../../GameProvider/GameProvider';
import type { Cell } from '../../../types';
import { same } from '../../../utils';
import styles from './GameCell.module.scss';

interface Props {
    cell: Cell;
}
export const GameCell: React.FC<Props> = ({ cell }) => {
    const { t } = useLanguage();
    const { snake, food } = useGame();

    const snakeIndex = snake.findIndex((part) => same(part, cell));
    const isFood = food && same(food, cell);
    const isLightCell = (cell.x + cell.y) % 2 === 0;

    return (
        <div key={cell.index}
            className={classNames(styles.cell, {
                [styles.cellLight as string]: isLightCell,
                [styles.cellDark as string]: !isLightCell,
                [styles.cellFood as string]: isFood,
                [styles.cellSnake as string]: snakeIndex >= 0,
                [styles.cellHead as string]: snakeIndex === 0,
            })
            }
            role="gridcell" aria-label={
                snakeIndex === 0 ? t('snakeHead') : snakeIndex > 0 ? t('snakeBody') : isFood ? t('food') : t('empty')
            }>{snakeIndex === 0 && <span className={styles.eyes} aria-hidden="true" />}</div>
    );

}