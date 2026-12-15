import styles from './Ambient.module.scss';

export const Ambient = () => {
    return (
        <>
            <div className={styles.ambient + ' ' + styles['ambientOne']} />
            <div className={styles.ambient + ' ' + styles['ambientTwo']} />
        </>
    );
};