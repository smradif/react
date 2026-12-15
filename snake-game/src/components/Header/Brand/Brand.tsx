import { memo } from 'react';
import { useLanguage } from '../../../i18n/LanguageProvider';
import styles from './Brand.module.scss';

const BrandComponent = () => {
    const { t } = useLanguage();
    return (
        <a className={styles.brand} href="#" aria-label={t('header.homeAria')}>
            <span className={styles.brandMark}>✳</span> <span>{t('header.neon')}</span><span>{t('header.snake')}</span>
        </a>
    )
}

export const Brand = memo(BrandComponent)