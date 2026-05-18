type ButtonProps = {
    onClick: () => void;
    label: string;
};

const Button = ({ onClick, label }: ButtonProps) => (
    <button onClick={onClick}>{label}</button>
);

export default Button;