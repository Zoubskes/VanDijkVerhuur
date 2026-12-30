import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { DateInput } from '@/components/ui/date-input';
import { DescriptionList } from '@/components/ui/description-list';
import { Dialog } from '@/components/ui/dialog';
import { FormField } from '@/components/ui/form-field';
import { MachineDrawing } from '@/features/machines/machine-drawing';
import { PhoneLink } from '@/features/reservations/phone-link';
import { ReservationStateBadge } from '@/features/reservations/reservation-state-badge';
import type { Reservation } from '@/features/reservations/types';
import { formatShortDay } from '@/lib/day';
import { formatEuro } from '@/lib/money';
import { cancel, returnMethod } from '@/routes/reservations';

export type OpenDialog = {
    type: 'details' | 'cancel' | 'return';
    reservation: Reservation;
};

type ReservationDialogsProps = {
    openDialog: OpenDialog | null;
    onChange: (dialog: OpenDialog | null) => void;
};

/**
 * Everything that can be done with one reservation. The planning board and the list both use it, so
 * cancelling and returning work the same in both places.
 */
export function ReservationDialogs({
    openDialog,
    onChange,
}: ReservationDialogsProps) {
    const close = () => onChange(null);

    if (openDialog === null) {
        return null;
    }

    const { type, reservation } = openDialog;

    switch (type) {
        case 'details':
            return (
                <ReservationDialog
                    reservation={reservation}
                    onClose={close}
                    onCancel={() => onChange({ type: 'cancel', reservation })}
                    onRegisterReturn={() =>
                        onChange({ type: 'return', reservation })
                    }
                />
            );
        case 'cancel':
            return (
                <CancelReservationDialog
                    reservation={reservation}
                    onClose={close}
                />
            );
        case 'return':
            return (
                <RegisterReturnDialog
                    reservation={reservation}
                    onClose={close}
                />
            );
    }
}

type DialogContentProps = {
    reservation: Reservation;
    onClose: () => void;
};

type ReservationDialogProps = DialogContentProps & {
    onCancel: () => void;
    onRegisterReturn: () => void;
};

function ReservationDialog({
    reservation,
    onClose,
    onCancel,
    onRegisterReturn,
}: ReservationDialogProps) {
    return (
        <Dialog
            isOpen
            onClose={onClose}
            title={reservation.companyName}
            closeLabel="Sluiten"
            media={<DialogDrawing reservation={reservation} />}
            actions={
                <>
                    {reservation.canCancel && (
                        <Button onClick={onCancel}>Afzeggen</Button>
                    )}
                    {reservation.canRegisterReturn && (
                        <Button variant="primary" onClick={onRegisterReturn}>
                            Machine is terug
                        </Button>
                    )}
                </>
            }
        >
            <div>
                <ReservationStateBadge state={reservation.state} />
            </div>
            <ReservationFacts reservation={reservation} />
        </Dialog>
    );
}

function CancelReservationDialog({ reservation, onClose }: DialogContentProps) {
    const form = useForm({});

    return (
        <Dialog
            isOpen
            onClose={onClose}
            title="Afspraak afzeggen?"
            closeLabel="Sluiten"
            media={<DialogDrawing reservation={reservation} />}
            onSubmit={() =>
                form.submit(cancel(reservation.id), {
                    preserveScroll: true,
                    onSuccess: onClose,
                })
            }
            actions={
                <Button type="submit" variant="danger" isBusy={form.processing}>
                    Afspraak afzeggen
                </Button>
            }
        >
            <ReservationFacts reservation={reservation} />
            <p>
                De machine is dan weer vrij voor deze dagen. De afspraak blijft
                zichtbaar als afgezegd. Dit kun je niet terugdraaien.
            </p>
        </Dialog>
    );
}

function RegisterReturnDialog({ reservation, onClose }: DialogContentProps) {
    const form = useForm({ returnedOn: reservation.latestReturnDay });

    return (
        <Dialog
            isOpen
            onClose={onClose}
            title="Machine is terug"
            closeLabel="Sluiten"
            media={<DialogDrawing reservation={reservation} />}
            onSubmit={() =>
                form.submit(returnMethod(reservation.id), {
                    preserveScroll: true,
                    onSuccess: onClose,
                })
            }
            actions={
                <Button
                    type="submit"
                    variant="primary"
                    isBusy={form.processing}
                >
                    Terugkomst opslaan
                </Button>
            }
        >
            <ReservationFacts reservation={reservation} />
            <FormField
                label="Op welke dag was hij echt terug?"
                hint="De keuring is de werkdag erna. De prijs verandert niet."
                error={form.errors.returnedOn}
            >
                {(control) => (
                    <DateInput
                        {...control}
                        name="returnedOn"
                        value={form.data.returnedOn}
                        onValueChange={(day) => form.setData('returnedOn', day)}
                        min={reservation.pickupOn}
                        max={reservation.latestReturnDay}
                    />
                )}
            </FormField>
        </Dialog>
    );
}

function DialogDrawing({ reservation }: { reservation: Reservation }) {
    return (
        <div className="sky-gradient pt-5">
            <div className="mx-auto -mb-1 w-47.5">
                <MachineDrawing kind={reservation.machine.kind} />
            </div>
            <div className="h-3 bg-asphalt" />
        </div>
    );
}

function ReservationFacts({ reservation }: { reservation: Reservation }) {
    const {
        machine,
        companyName,
        phone,
        pickupOn,
        returnOn,
        returnedOn,
        totalCents,
    } = reservation;

    return (
        <DescriptionList
            items={[
                { term: 'Klant', description: companyName },
                { term: 'Telefoon', description: <PhoneLink phone={phone} /> },
                {
                    term: 'Machine',
                    description: `${machine.name}, ${machine.number}`,
                },
                {
                    term: 'Dagen',
                    description: `${formatShortDay(pickupOn)} t/m ${formatShortDay(returnOn)}`,
                },
                ...(returnedOn
                    ? [
                          {
                              term: 'Echt terug',
                              description: formatShortDay(returnedOn),
                          },
                      ]
                    : []),
                { term: 'Totaal', description: formatEuro(totalCents) },
            ]}
        />
    );
}
