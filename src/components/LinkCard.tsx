interface LinkCardProps {
    href: string;
    icon: string;
    label: string;
}

const LinkCard = ({ href, icon, label }: LinkCardProps) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-white rounded-xl px-5 py-4 shadow"
        >
            <div className="icon-box">
                <img src={icon} className="icon" alt={label} />
            </div>
            <span className="font-medium">{label}</span>
        </a>
    );
};

export default LinkCard;
