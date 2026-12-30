import { router, useForm } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { DateInput } from '@/components/ui/date-input';
import { FormField } from '@/components/ui/form-field';
import { RangeCalendar } from '@/components/ui/range-calendar';
import { SelectInput } from '@/components/ui/select-input';
import { TextInput } from '@/components/ui/text-input';
import type { Machine } from '@/features/machines/types';
import {
    calendarLegend,
    toCalendarDays,
} from '@/features/reservations/calendar-days';
import { ReservationStage } from '@/features/reservations/reservation-stage';
import type {
    RentalPeriod,
    ReservationCalendar,
    ReservationFormData,
} from '@/features/reservations/types';
import { useReservationQuote } from '@/features/reservations/use-reservation-quote';
import type { Day } from '@/lib/day';
import { index as machinesIndex } from '@/routes/machines';
import { create, store } from '@/routes/reservations';

type ReservationFormProps = {
    machines: Machine[];
    initialMachineId: number | null;
    initialPickupOn: Day | null;
    calendar: ReservationCalendar;
};

/**
 * Fetches another part of the calendar without touching what is filled in. The URL changes along,
 * so the calendar is still right after a refresh or a refused save.
 */
function loadCalendar(machineId: string, from: Day) {
    router.visit(
        create({ query: { machine: machineId || undefined, vanaf: from } }),
        {
            only: ['calendar'],
            preserveState: true,
            preserveScroll: true,
            replace: true,
        },
    );
}

/**
 * The calendar and the date fields change the same two values, so they always agree.
 */
export function ReservationForm({
    machines,
    initialMachineId,
    initialPickupOn,
    calendar,
}: ReservationFormProps) {
    const form = useForm<ReservationFormData>({
        machineId: initialMachineId === null ? '' : String(initialMachineId),
        pickupOn: initialPickupOn ?? '',
        returnOn: '',
        companyName: '',
        phone: '',
    });
    const { machineId, pickupOn, returnOn } = form.data;
    const period: RentalPeriod = { machineId, pickupOn, returnOn };
    const {
        quote,
        errors: quoteErrors,
        hasFailed,
        request: requestQuote,
    } = useReservationQuote(period);
    const errors = { ...quoteErrors, ...form.errors };
    const firstVisibleDay = calendar.days[0].date;
    const lastVisibleDay = calendar.days[calendar.days.length - 1].date;

    const formRef = useRef<HTMLFormElement>(null);
    const [failedAttempts, setFailedAttempts] = useState(0);

    useEffect(() => {
        if (failedAttempts > 0) {
            formRef.current
                ?.querySelector<HTMLElement>('[aria-invalid="true"]')
                ?.focus();
        }
    }, [failedAttempts]);

    const changePeriod = (change: Partial<RentalPeriod>) => {
        const nextPeriod = { ...period, ...change };

        form.setData((data) => ({ ...data, ...change }));
        form.clearErrors('machineId', 'pickupOn', 'returnOn');
        requestQuote(nextPeriod);

        const isPickupOutOfView =
            nextPeriod.pickupOn !== '' &&
            (nextPeriod.pickupOn < firstVisibleDay ||
                nextPeriod.pickupOn > lastVisibleDay);

        if (nextPeriod.machineId !== machineId) {
            loadCalendar(nextPeriod.machineId, firstVisibleDay);
        } else if (change.pickupOn !== undefined && isPickupOutOfView) {
            loadCalendar(machineId, nextPeriod.pickupOn);
        }
    };

    return (
        <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <ReservationStage
                machine={
                    machines.find(
                        (machine) => String(machine.id) === machineId,
                    ) ?? null
                }
                quote={quote}
                hasQuoteFailed={hasFailed}
            />
            <form
                ref={formRef}
                noValidate
                aria-label="Nieuwe afspraak"
                className="grid content-start gap-5.5 px-[clamp(16px,3.4vw,56px)] pt-8 pb-12 lg:pt-30"
                onSubmit={(event) => {
                    event.preventDefault();
                    form.submit(store(), {
                        preserveScroll: true,
                        onError: () =>
                            setFailedAttempts((attempts) => attempts + 1),
                    });
                }}
            >
                <FormField label="Welke machine?" error={errors.machineId}>
                    {(control) => (
                        <SelectInput
                            {...control}
                            name="machineId"
                            placeholder="Kies een machine"
                            value={machineId}
                            onValueChange={(value) =>
                                changePeriod({ machineId: value })
                            }
                            options={machines.map((machine) => ({
                                value: String(machine.id),
                                label: `${machine.name} (${machine.number})`,
                            }))}
                        />
                    )}
                </FormField>
                <RangeCalendar
                    label="Ophaaldag en terugbrengdag"
                    days={toCalendarDays(calendar.days, quote, period)}
                    value={{ start: pickupOn, end: returnOn }}
                    onValueChange={({ start, end }) =>
                        changePeriod({ pickupOn: start, returnOn: end })
                    }
                    previous={{
                        label: 'Eerder',
                        onSelect:
                            calendar.previousFrom === null
                                ? null
                                : () =>
                                      loadCalendar(
                                          machineId,
                                          calendar.previousFrom ??
                                              firstVisibleDay,
                                      ),
                    }}
                    next={{
                        label: 'Later',
                        onSelect: () =>
                            loadCalendar(machineId, calendar.nextFrom),
                    }}
                    legend={calendarLegend}
                />
                <div className="grid gap-3.5 sm:grid-cols-2">
                    <FormField label="Ophaaldag" error={errors.pickupOn}>
                        {(control) => (
                            <DateInput
                                {...control}
                                name="pickupOn"
                                value={pickupOn}
                                onValueChange={(day) =>
                                    changePeriod({ pickupOn: day })
                                }
                            />
                        )}
                    </FormField>
                    <FormField label="Terugbrengdag" error={errors.returnOn}>
                        {(control) => (
                            <DateInput
                                {...control}
                                name="returnOn"
                                value={returnOn}
                                onValueChange={(day) =>
                                    changePeriod({ returnOn: day })
                                }
                                min={pickupOn}
                            />
                        )}
                    </FormField>
                    <FormField label="Bedrijfsnaam" error={errors.companyName}>
                        {(control) => (
                            <TextInput
                                {...control}
                                name="companyName"
                                autoComplete="off"
                                value={form.data.companyName}
                                onValueChange={(value) => {
                                    form.setData('companyName', value);
                                    form.clearErrors('companyName');
                                }}
                            />
                        )}
                    </FormField>
                    <FormField label="Telefoonnummer" error={errors.phone}>
                        {(control) => (
                            <TextInput
                                {...control}
                                name="phone"
                                type="tel"
                                autoComplete="off"
                                value={form.data.phone}
                                onValueChange={(value) => {
                                    form.setData('phone', value);
                                    form.clearErrors('phone');
                                }}
                            />
                        )}
                    </FormField>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        type="submit"
                        variant="primary"
                        size="large"
                        isBusy={form.processing}
                    >
                        Afspraak opslaan
                    </Button>
                    <ButtonLink href={machinesIndex()} variant="quiet">
                        Annuleren
                    </ButtonLink>
                </div>
            </form>
        </div>
    );
}
