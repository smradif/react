import { type PropsWithChildren, type ReactNode } from 'react';
import classname from 'classnames';
import styles from './Button.module.scss';

interface Props {
    type: 'primary' | 'ghost' | 'icon';
    onClick: (e: any) => void;
    children: string | ReactNode;
    title: string;
}
export const Button: React.FC<PropsWithChildren<Props>> = ({ type, children, onClick, title }) => {
    return <button className={classname(styles.button, {
        [String(styles.iconButton)]: type === 'icon',
        [String(styles.primaryButton)]: type === 'primary',
        [String(styles.ghostButton)]: type === 'ghost'
    })} onClick={onClick} title={title}>{children}</button>
}