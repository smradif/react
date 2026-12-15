import styles from './Header.module.scss';
import { Brand } from './Brand';
import { Actions } from './Actions';

export const Header = () => (
    <header className={styles.topbar}>
        <Brand />
        <Actions />
    </header>
)
