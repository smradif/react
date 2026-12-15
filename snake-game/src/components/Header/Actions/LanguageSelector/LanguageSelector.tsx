import type React from 'react';
import { useLanguage } from '../../../../i18n/LanguageProvider';
import styles from './LanguageSelector.module.scss';
import { Dropdown } from '../../../../common/Dropdown';
import { LanguageOptions } from '../../../GameLayout/constants';

export const LanguageSelector: React.FC = () => {
    const { language, setLanguage, t } = useLanguage();
    return (
        <Dropdown name="language-selector" value={language} onChange={(event) => setLanguage(event.target.value as 'en' | 'fr')} title={t('language')} options={LanguageOptions(t)} className={styles.languageSelect}></Dropdown>
    )
}