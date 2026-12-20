interface PlaceholderPageProps {
    title: string;
    description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
    return (
        <div className="card">
            <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{title}</h2>
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>{description}</p>
        </div>
    );
}