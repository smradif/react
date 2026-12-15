import { memo } from 'react';
import { useLanguage } from '../../i18n/LanguageProvider';
import styles from './Footer.module.scss';

const FooterComponent = () => {
    const { t } = useLanguage();
    return (
        <footer className={styles.footer}>
            <span>NEON SNAKE <i>•</i> {t('builtToPlay')}</span>
            <span>{t('controlsFooter')}</span>
        </footer>
    )
}

export const Footer = memo(FooterComponent);