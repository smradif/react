import classNames from 'classnames';
import styles from './Dropdown.module.scss';

interface OptionProp {
    text: string;
    value: string;
}
interface Props<T> {
    name: string;
    value: string | number | readonly string[];
    options: OptionProp[];
    onChange: (value: T) => void;
    title: string;
    className?: string | undefined;
}

export const Dropdown = <T,>({ name, value, options, onChange, title, className = '' }: Props<T>) => {
    return (
        <select
            name={name}
            value={value}
            onChange={(e) => onChange(e.target.value as T)}
            title={title}
            aria-label={title}
            className={classNames(styles.dropdown, className)}
        >
            {options.map(op => (
                <option key={op.value} value={op.value}>{op.text}</option>
            ))}
        </select>
    );
}