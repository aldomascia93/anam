'use client';

import { useId, useState } from 'react';

import { Subtitle } from '@/components/ui/Subtitle';
import { schedule, scheduleCopy, scheduleCourses } from '@/data/schedule';
import { cn } from '@/lib/cn';

export type WeeklyScheduleProps = {
    title: string;
    subtitle?: string;
    text?: string;
    className?: string;
};

/**
 * Orario settimanale: una colonna (lista) per giorno, impilate su mobile.
 * Filtro per disciplina con pulsanti `aria-pressed`; le lezioni escluse sono nascoste
 * con l'attributo `hidden`, quindi spariscono anche per i lettori di schermo.
 *
 * Hook di stile: `data-schedule`, `data-schedule-filter`, `data-schedule-day`,
 * `data-schedule-lesson`, `data-schedule-time`, `data-schedule-course`,
 * `data-schedule-meta` (e `data-active` sul filtro selezionato).
 */
export function WeeklySchedule({ title, subtitle, text, className }: WeeklyScheduleProps) {
    const headingId = useId();
    const [selected, setSelected] = useState<string | null>(null);

    const visibleCount = schedule.reduce(
        (total, day) =>
            total + day.lessons.filter((lesson) => !selected || lesson.course === selected).length,
        0,
    );

    return (
        <section
            id="orario-settimanale"
            aria-labelledby={headingId}
            className={cn('pt-section-lg pb-section-lg', className)}
            data-schedule
        >
            <div data-anim-container className="container">
                <div className="grid-main">
                    <div className="col-span-full lg:col-span-3">
                        {subtitle ? <Subtitle data-anim="slide-up delay-1">{subtitle}</Subtitle> : null}
                    </div>

                    <div className="col-span-full lg:col-span-9">
                        <h2
                            id={headingId}
                            data-anim="slide-up delay-1"
                            className="text-40 md:text-60 lg:text-80 max-lg:mt-6"
                        >
                            {title}
                        </h2>

                        {text ? (
                            <p data-anim="slide-up delay-2" className="max-w-[48ch] mt-4 lg:mt-6">
                                {text}
                            </p>
                        ) : null}
                    </div>
                </div>

                <div
                    role="group"
                    aria-label={scheduleCopy.filterLabel}
                    className="flex flex-wrap gap-2 mt-10 lg:mt-15"
                    data-anim="slide-up delay-3"
                >
                    {[null, ...scheduleCourses].map((course) => {
                        const isActive = selected === course;

                        return (
                            <button
                                key={course ?? 'all'}
                                type="button"
                                aria-pressed={isActive}
                                data-schedule-filter
                                data-active={isActive ? '' : undefined}
                                className={cn(
                                    'button -sm -button-type-1 min-h-11',
                                    isActive ? '-solid' : '-outline',
                                )}
                                onClick={() => setSelected(course)}
                            >
                                {course ?? scheduleCopy.all}
                            </button>
                        );
                    })}
                </div>

                <p className="sr-only" role="status">
                    {visibleCount}{' '}
                    {visibleCount === 1 ? scheduleCopy.resultOne : scheduleCopy.resultMany}
                </p>

                <div
                    data-anim="slide-up delay-4"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-6 lg:mt-8"
                >
                    {schedule.map((day) => {
                        const dayHeadingId = `${headingId}-${day.id}`;
                        const lessons = day.lessons.filter(
                            (lesson) => !selected || lesson.course === selected,
                        );

                        return (
                            <section
                                key={day.id}
                                aria-labelledby={dayHeadingId}
                                className="rounded-16 bg-card-1 drop-shadow-card-2 p-5 lg:p-6"
                                data-schedule-day
                            >
                                <h3
                                    id={dayHeadingId}
                                    className="text-24 md:text-32 leading-100 -tracking-2 font-medium"
                                >
                                    {day.label}
                                </h3>

                                {lessons.length > 0 ? (
                                    <ul className="flex flex-col gap-5 mt-6">
                                        {lessons.map((lesson) => (
                                            <li
                                                key={`${lesson.start}-${lesson.course}`}
                                                className="border-t border-line-1 pt-5"
                                                data-schedule-lesson
                                            >
                                                <p
                                                    className="text-14 leading-100 font-medium tabular-nums text-content-1"
                                                    data-schedule-time
                                                >
                                                    {lesson.start} – {lesson.end}
                                                </p>

                                                <p
                                                    className="text-18 md:text-20 leading-120 -tracking-2 font-medium text-title-1 mt-3"
                                                    data-schedule-course
                                                >
                                                    {lesson.course}
                                                </p>

                                                <p
                                                    className="text-14 leading-130 text-body-1 mt-2"
                                                    data-schedule-meta
                                                >
                                                    {lesson.level}
                                                </p>

                                                <p
                                                    className="text-14 leading-130 text-body-1 mt-1"
                                                    data-schedule-meta
                                                >
                                                    {scheduleCopy.teacher}: {lesson.teacher} ·{' '}
                                                    {lesson.room}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-14 text-body-1 mt-5" data-schedule-empty>
                                        {scheduleCopy.empty}
                                    </p>
                                )}
                            </section>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
