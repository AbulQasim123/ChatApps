export default function FormField({
    id,
    type = "text",
    placeholder,
    value,
    onChange,
    error,
}) {
    return (
        <div>
            <input
                id={id}
                name={id}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full border p-2 rounded"
            />
            {error && <small className="text-red-500 text-sm italic block">{error}</small>}
        </div>
    );
}
