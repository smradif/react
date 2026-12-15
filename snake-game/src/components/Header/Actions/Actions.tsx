import { memo } from 'react';
import { useLanguage } from '../../../i18n/LanguageProvider';
import { LanguageSelector } from "./LanguageSelector"
import styles from './Actions.module.scss';

const ActionsComponent = () => {
    const { t } = useLanguage();
    return (
        <div className={styles.headerActions}>
            <div className={styles.topbarTag}>
                <span className={styles.liveDot} /> {t('arcadeMode')}
            </div>
            <LanguageSelector />
        </div>
    )
}

export const Actions = memo(ActionsComponent);