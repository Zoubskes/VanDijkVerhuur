type PhoneLinkProps = {
    phone: string;
};

/**
 * Calls the customer with one tap on a phone.
 */
export function PhoneLink({ phone }: PhoneLinkProps) {
    return (
        <a
            href={`tel:${phone.replace(/[^\d+]/g, '')}`}
            className="font-semibold whitespace-nowrap underline underline-offset-4"
        >
            {phone}
        </a>
    );
}
