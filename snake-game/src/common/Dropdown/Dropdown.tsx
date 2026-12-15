import classNames from 'classnames';
import styles from './Dropdown.module.scss';

interface OptionProp {
    text: string;
    value: string;
}
interface Props {
    name: string;
    value: string | number | readonly string[] | undefined;
    options: OptionProp[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => void;
    title: string;
    className?: string | undefined;
}
export const Dropdown: React.FC<Props> = ({ name, value, options, onChange, title, className = '' }) => {
    return (
        <select name={name} value={value} onChange={onChange} title={title} aria-label={title} className={classNames(styles.dropdown, className)}>
            {options.map(op => (<option value={op.value}>{op.text}</option>))}
        </select>
    );
}