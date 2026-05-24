interface SummaryCardProps {
    title: string;
    value: number;
}

function SummaryCard({ title, value }:SummaryCardProps) {
    return (
        <article className="summary-card">
            <p className="summary-title">{title}</p>
            <p className="summary-value">{value}</p>
        </article>
    );
}

export default SummaryCard;