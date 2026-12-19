/**
 * Dati generali di ANAM Dance Company.
 * Le voci marcate `// da confermare` sono segnaposto: sostituirle prima del lancio.
 */
export const general = {
    name: 'ANAM',
    fullName: 'ANAM Dance Company',
    /** Usato nei wordmark (preloader, CTA). */
    nameFancy: 'ANAM',
    /** Descrizione breve (dalla bio Instagram). */
    tagline: 'Compagnia di danza contemporanea based in Molise',
    /** Bio Instagram: Create | Education | Dance Community. */
    pillars: ['Create', 'Education', 'Dance Community'],
    /** Instagram: unico social noto. */
    instagram: {
        handle: '@anamdancecompany',
        url: 'https://www.instagram.com/anamdancecompany/',
    },
    /** Direzione artistica. */
    artisticDirector: {
        name: 'Alisia Ialicicco',
        handle: '@alisia_ialicicco',
        url: 'https://www.instagram.com/alisia_ialicicco/',
    },
    // da confermare: email, telefono e sede sono segnaposto (dominio `.example` riservato).
    email: 'info@anam.example',
    number: '+39 000 000 0000',
    address: 'Molise · sede da confermare',
    /** Link "Apri in Google Maps" (segnaposto: ricerca generica su Molise). // da confermare */
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Molise',
    /** Embed OpenStreetMap centrato su Campobasso (indicativo). // da confermare */
    mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=14.6427%2C41.5503%2C14.6827%2C41.5703&layer=mapnik',
    /** Luoghi ricorrenti delle attività (dal profilo Instagram). // sedi e città da confermare */
    venues: [
        'Circolo Sannitico',
        'Samnium Innovation Hub',
        'La Pinetina – Campitello Matese',
        'Frentania Teatri – Termoli',
    ],
    // da confermare: dati legali
    legal: {
        denomination: 'ANAM Dance Company (denominazione legale da confermare)',
        taxCode: 'C.F. da confermare',
        vatNumber: 'P.IVA da confermare',
    },
} as const;
