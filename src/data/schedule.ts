/**
 * Calendario settimanale: SEGNAPOSTO (giorni, orari, docenti e luoghi da confermare).
 * Per aggiornarlo basta modificare questo file: ogni giorno ha un elenco di
 * appuntamenti, ordinati per orario di inizio.
 */

export type ScheduleLesson = {
    /** Percorso (deve corrispondere a una voce di `scheduleCourses`). */
    course: string;
    /** Livello e/o fascia d'età. */
    level: string;
    start: string;
    end: string;
    teacher: string;
    room: string;
};

export type ScheduleDay = {
    id: string;
    label: string;
    lessons: ScheduleLesson[];
};

const TBD = 'da confermare';

export const schedule: ScheduleDay[] = [
    {
        id: 'lunedi',
        label: 'Lunedì',
        lessons: [
            { course: 'Lab di danza contemporanea', level: 'Livello da confermare', start: '18:00', end: '19:30', teacher: TBD, room: 'luogo da confermare' },
        ],
    },
    {
        id: 'martedi',
        label: 'Martedì',
        lessons: [
            { course: 'Mov.xTutti', level: 'Aperto a tutti', start: '19:00', end: '20:00', teacher: TBD, room: 'luogo da confermare' },
        ],
    },
    {
        id: 'mercoledi',
        label: 'Mercoledì',
        lessons: [
            { course: 'ANAM II', level: 'Giovani, età da confermare', start: '17:00', end: '19:00', teacher: TBD, room: 'luogo da confermare' },
        ],
    },
    {
        id: 'giovedi',
        label: 'Giovedì',
        lessons: [
            { course: 'Storia della danza', level: 'Incontro', start: '18:30', end: '20:00', teacher: TBD, room: 'luogo da confermare' },
        ],
    },
    {
        id: 'venerdi',
        label: 'Venerdì',
        lessons: [
            { course: 'Lab di danza contemporanea', level: 'Livello da confermare', start: '18:00', end: '19:30', teacher: TBD, room: 'luogo da confermare' },
        ],
    },
    {
        id: 'sabato',
        label: 'Sabato',
        lessons: [],
    },
];

/** Percorsi selezionabili nel filtro (ricavati dagli appuntamenti, in ordine alfabetico). */
export const scheduleCourses: string[] = Array.from(
    new Set(schedule.flatMap((day) => day.lessons.map((lesson) => lesson.course))),
).sort((a, b) => a.localeCompare(b, 'it'));

export const scheduleCopy = {
    filterLabel: 'Filtra per percorso',
    all: 'Tutti',
    empty: 'Nessun appuntamento',
    teacher: 'Docente',
    room: 'Luogo',
    /** Testo per i lettori di schermo: "{n} appuntamenti mostrati". */
    resultOne: 'appuntamento mostrato',
    resultMany: 'appuntamenti mostrati',
} as const;
