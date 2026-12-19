/**
 * Orario settimanale (segnaposto). Per aggiornarlo basta modificare questo file:
 * ogni giorno ha un elenco di lezioni, ordinate per orario di inizio.
 */

export type ScheduleLesson = {
    /** Disciplina (deve corrispondere a una voce di `scheduleCourses`). */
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

export const schedule: ScheduleDay[] = [
    {
        id: 'lunedi',
        label: 'Lunedì',
        lessons: [
            { course: 'Propedeutica', level: '4-6 anni', start: '16:30', end: '17:15', teacher: 'Sara Bellini', room: 'Sala 2' },
            { course: 'Hip Hop', level: 'Junior 8-13 anni', start: '17:30', end: '18:30', teacher: 'Marco Valenti', room: 'Sala 1' },
            { course: 'Contemporaneo', level: 'Intermedio', start: '18:30', end: '19:45', teacher: 'Giulia Ferrante', room: 'Sala 1' },
            { course: 'Heels e Commercial', level: 'Principianti', start: '19:00', end: '20:00', teacher: 'Chiara Rinaldi', room: 'Sala 2' },
        ],
    },
    {
        id: 'martedi',
        label: 'Martedì',
        lessons: [
            { course: 'Modern Jazz', level: 'Principianti, dai 10 anni', start: '17:00', end: '18:00', teacher: 'Elisa Moretti', room: 'Sala 1' },
            { course: 'Breaking', level: 'Principianti, dai 10 anni', start: '18:00', end: '19:00', teacher: 'Davide Conti', room: 'Sala 2' },
            { course: 'Hip Hop', level: 'Teen e adulti, intermedio', start: '19:00', end: '20:00', teacher: 'Marco Valenti', room: 'Sala 1' },
        ],
    },
    {
        id: 'mercoledi',
        label: 'Mercoledì',
        lessons: [
            { course: 'Propedeutica', level: '4-6 anni', start: '16:30', end: '17:15', teacher: 'Sara Bellini', room: 'Sala 2' },
            { course: 'Modern Jazz', level: 'Intermedio', start: '17:30', end: '18:30', teacher: 'Elisa Moretti', room: 'Sala 1' },
            { course: 'Contemporaneo', level: 'Avanzato', start: '18:45', end: '20:00', teacher: 'Giulia Ferrante', room: 'Sala 1' },
        ],
    },
    {
        id: 'giovedi',
        label: 'Giovedì',
        lessons: [
            { course: 'Hip Hop', level: 'Junior 8-13 anni', start: '17:30', end: '18:30', teacher: 'Marco Valenti', room: 'Sala 1' },
            { course: 'Breaking', level: 'Intermedio', start: '18:30', end: '19:30', teacher: 'Davide Conti', room: 'Sala 2' },
            { course: 'Heels e Commercial', level: 'Intermedio', start: '19:30', end: '20:30', teacher: 'Chiara Rinaldi', room: 'Sala 1' },
        ],
    },
    {
        id: 'venerdi',
        label: 'Venerdì',
        lessons: [
            { course: 'Modern Jazz', level: 'Avanzato', start: '17:00', end: '18:00', teacher: 'Elisa Moretti', room: 'Sala 1' },
            { course: 'Heels e Commercial', level: 'Principianti', start: '18:00', end: '19:00', teacher: 'Chiara Rinaldi', room: 'Sala 2' },
            { course: 'Contemporaneo', level: 'Principianti, dai 12 anni', start: '19:00', end: '20:15', teacher: 'Giulia Ferrante', room: 'Sala 1' },
        ],
    },
    {
        id: 'sabato',
        label: 'Sabato',
        lessons: [
            { course: 'Propedeutica', level: '4-6 anni', start: '10:00', end: '10:45', teacher: 'Sara Bellini', room: 'Sala 2' },
            { course: 'Hip Hop', level: 'Teen, principianti', start: '10:30', end: '11:30', teacher: 'Marco Valenti', room: 'Sala 1' },
            { course: 'Breaking', level: 'Principianti, dai 10 anni', start: '11:45', end: '12:45', teacher: 'Davide Conti', room: 'Sala 1' },
        ],
    },
];

/** Discipline selezionabili nel filtro (ricavate dalle lezioni, in ordine alfabetico). */
export const scheduleCourses: string[] = Array.from(
    new Set(schedule.flatMap((day) => day.lessons.map((lesson) => lesson.course))),
).sort((a, b) => a.localeCompare(b, 'it'));

export const scheduleCopy = {
    filterLabel: 'Filtra per disciplina',
    all: 'Tutte',
    empty: 'Nessuna lezione',
    teacher: 'Insegnante',
    room: 'Sala',
    /** Testo per i lettori di schermo: "{n} lezioni mostrate". */
    resultOne: 'lezione mostrata',
    resultMany: 'lezioni mostrate',
} as const;
