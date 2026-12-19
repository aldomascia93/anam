/**
 * Dati generali dell'accademia. Nome, recapiti e dati legali sono segnaposto:
 * sostituirli con quelli veri prima del lancio.
 */
export const general = {
    // Nome dell'accademia: segnaposto da confermare.
    name: 'Anam',
    nameFancy: 'Anam',
    fancySign: '®',
    email: 'info@anam-danza.it',
    number: '+39 000 000 0000',
    address: 'Via Esempio 1, 00000 Città (XX)',
    /** Numero WhatsApp in formato internazionale, senza + né spazi. */
    whatsappNumber: '390000000000',
    whatsappUrl: 'https://wa.me/390000000000',
    /** Link "Apri in Google Maps" (segnaposto). */
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Esempio+1+Citt%C3%A0',
    /** Embed OpenStreetMap (segnaposto: centrato su coordinate d'esempio). */
    mapEmbedUrl:
        'https://www.openstreetmap.org/export/embed.html?bbox=12.4764%2C41.8886%2C12.4964%2C41.9006&layer=mapnik',
    /** Orari di segreteria. */
    secretariatHours: [
        { days: 'Lunedì – Venerdì', hours: '15:00 – 20:30' },
        { days: 'Sabato', hours: '10:00 – 13:00' },
        { days: 'Domenica', hours: 'Chiuso' },
    ],
    legal: {
        denomination: 'Anam A.S.D. (denominazione da confermare)',
        taxCode: 'C.F. 00000000000',
        vatNumber: 'P.IVA 00000000000',
    },
} as const;
