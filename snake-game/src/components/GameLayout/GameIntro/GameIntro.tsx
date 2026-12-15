import { useLanguage } from '../../../i18n/LanguageProvider';
import styles from './GameIntro.module.scss';

export const GameIntro = () => {
    const { t } = useLanguage();

    return (
        <div className={styles.intro}>
            <p className={styles.eyebrow}>{t('classicReimagined')}</p>
            <h1>{t('staySharp')}<br /><span>{t('keepGrowing')}</span></h1>
            <p className={styles.introCopy}>{t('introCopy')}</p>
            <div className={styles.controlHint}>
                <span className={styles.keycap}>↑</span>
                <span className={styles.keycap}>←</span>
                <span className={styles.keycap}>↓</span>
                <span className={styles.keycap}>→</span>
                <span className={styles.hintLabel}>{t('wasd')}</span>
            </div>
        </div>
    )
}