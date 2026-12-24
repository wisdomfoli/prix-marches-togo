type Props<T> = {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
};

/** Choix unique sous forme de boutons côte à côte. */
export function Pills<T extends string | number>({ label, options, value, onChange }: Props<T>) {
  return (
    <fieldset className="inline-flex rounded-full bg-field p-1">
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="cursor-pointer rounded-full px-3 py-1.5 font-medium whitespace-nowrap md:px-4 has-checked:bg-leaf has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
        >
          <input
            type="radio"
            name={label}
            className="sr-only"
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
