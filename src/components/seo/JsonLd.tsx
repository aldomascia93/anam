/**
 * Inserisce un blocco JSON-LD (dati strutturati schema.org). Componente server.
 * `<` è codificato come `\u003c` per impedire la chiusura anticipata del tag script.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}
