import type { ReactNode } from 'react';
import type { MachineKind } from '@/features/machines/types';

/** A drawing has its own fixed colours. They are described in DESIGN.md. */
const colors = {
    body: '#ffc914',
    shade: '#dd9a00',
    light: '#ffe588',
    dark: '#13272b',
    grey: '#5d7478',
    glass: '#a9e0e4',
    metal: '#dfe9e9',
    orange: '#ff7a3d',
};

type LineProps = { d: string; color: string; width: number };

function Line({ d, color, width }: LineProps) {
    return (
        <path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    );
}

type WheelProps = { x: number; y: number; radius: number };

function Wheel({ x, y, radius }: WheelProps) {
    return (
        <>
            <circle cx={x} cy={y} r={radius} fill={colors.dark} />
            <circle cx={x} cy={y} r={radius * 0.55} fill={colors.metal} />
            <circle cx={x} cy={y} r={radius * 0.22} fill={colors.grey} />
        </>
    );
}

type WorkerProps = { x: number; y: number };

function Worker({ x, y }: WorkerProps) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <path d="M-8 0v-15q0-7 8-7t8 7v15z" fill={colors.orange} />
            <path d="M-8 -9h16v3h-16z" fill={colors.light} />
            <circle cy={-27} r={6} fill="#d99a72" />
            <path d="M-8 -28a8 8 0 0 1 16 0z" fill="#fff" />
        </g>
    );
}

type MovingPartProps = { origin: string; children: ReactNode };

/** Sways slowly around the point where the part is attached to the machine. */
function MovingPart({ origin, children }: MovingPartProps) {
    return (
        <g
            className="motion-safe:animate-sway"
            style={{ transformBox: 'view-box', transformOrigin: origin }}
        >
            {children}
        </g>
    );
}

function BoomLift() {
    return (
        <>
            <MovingPart origin="74px 104px">
                <Line d="M74 104 46 48" color={colors.shade} width={13} />
                <Line d="M46 48 152 32" color={colors.body} width={13} />
                <Line d="M50 44 150 29" color={colors.light} width={3} />
                <circle cx={46} cy={48} r={8} fill={colors.dark} />
                <Line d="M152 32l10 12" color={colors.dark} width={7} />
                <Worker x={170} y={44} />
                <path d="M148 42h46v6h-46z" fill={colors.dark} />
                <Line
                    d="M150 42V20h42v22M150 31h42"
                    color={colors.dark}
                    width={3}
                />
            </MovingPart>
            <path d="M36 122h122l6 16H32z" fill={colors.shade} />
            <path d="M50 100q0-8 8-8h70q10 0 10 10v22H50z" fill={colors.body} />
            <path d="M50 100q0-8 8-8h70q6 0 8 5H50z" fill={colors.light} />
            <path d="M102 104h26v12h-26z" fill={colors.dark} />
            <Line d="M107 108h16M107 112h16" color={colors.grey} width={2} />
            <Wheel x={58} y={143} radius={18} />
            <Wheel x={136} y={143} radius={18} />
        </>
    );
}

function ScissorLift() {
    return (
        <>
            {[0, 1, 2].map((level) => (
                <g key={level} transform={`translate(0 ${level * -26})`}>
                    <Line d="M58 122 142 96" color={colors.shade} width={8} />
                    <Line d="M142 122 58 96" color={colors.body} width={8} />
                    <circle cx={100} cy={109} r={4} fill={colors.dark} />
                </g>
            ))}
            <Worker x={84} y={42} />
            <path d="M38 38h124v9H38z" fill={colors.dark} />
            <Line
                d="M42 38V10h116v28M42 24h116M80 10v28M120 10v28"
                color={colors.dark}
                width={3.5}
            />
            <path
                d="M38 118h124q6 0 6 7v17H32v-17q0-7 6-7z"
                fill={colors.body}
            />
            <path d="M38 118h124q5 0 6 6H32q1-6 6-6z" fill={colors.light} />
            <path d="M84 128h32v9H84z" fill={colors.dark} />
            <Wheel x={60} y={146} radius={15} />
            <Wheel x={140} y={146} radius={15} />
        </>
    );
}

function MiniExcavator() {
    return (
        <>
            <path d="M22 130h12v30H18q-2-16 4-30z" fill={colors.shade} />
            <Line d="M30 146h20" color={colors.grey} width={6} />
            <MovingPart origin="120px 108px">
                <Line
                    d="M120 108Q126 62 150 40"
                    color={colors.body}
                    width={15}
                />
                <Line d="M126 86q6-26 20-42" color={colors.light} width={3} />
                <Line d="M150 40 178 92" color={colors.shade} width={11} />
                <Line d="M128 100 148 68" color={colors.metal} width={5} />
                <circle cx={150} cy={40} r={6} fill={colors.dark} />
                <path
                    d="M166 88l24 2q4 22-10 32-16-2-22-14z"
                    fill={colors.dark}
                />
                <path
                    d="M158 108l-6 8 10 1zM168 117l-4 9 9-3z"
                    fill={colors.metal}
                />
            </MovingPart>
            <path d="M54 34h54l8 60H54z" fill={colors.dark} />
            <path d="M61 42h40l6 44H61z" fill={colors.glass} />
            <path d="M61 86 88 42h12L73 86z" fill="#fff" opacity={0.45} />
            <path d="M48 28h66q5 0 5 9H48z" fill={colors.body} />
            <path d="M38 98q0-8 8-8h80q12 0 12 12v24H38z" fill={colors.body} />
            <path d="M38 98q0-8 8-8h80q9 0 11 7H38z" fill={colors.light} />
            <path d="M38 116h100v10H38z" fill={colors.shade} />
            <path d="M46 102h22v9H46z" fill={colors.dark} />
            <rect
                x={34}
                y={128}
                width={112}
                height={32}
                rx={16}
                fill={colors.dark}
            />
            <rect
                x={42}
                y={135}
                width={96}
                height={18}
                rx={9}
                fill={colors.grey}
            />
            {[54, 78, 102, 126].map((left) => (
                <circle
                    key={left}
                    cx={left}
                    cy={144}
                    r={7}
                    fill={colors.metal}
                />
            ))}
        </>
    );
}

function PlateCompactor() {
    return (
        <>
            <Line d="M76 116 30 50H12" color={colors.dark} width={8} />
            <Line d="M58 90 74 78" color={colors.dark} width={5} />
            <path d="M28 138l12 4h112l16-10 8 4-16 24H42z" fill={colors.dark} />
            <path d="M42 146h112l-6 8H46z" fill={colors.grey} />
            <path d="M62 108q0-8 8-8h66q10 0 10 10v30H62z" fill={colors.body} />
            <path d="M62 108q0-8 8-8h66q8 0 10 7H62z" fill={colors.light} />
            <path d="M62 130h84v10H62z" fill={colors.shade} />
            <rect
                x={78}
                y={66}
                width={52}
                height={36}
                rx={5}
                fill={colors.dark}
            />
            <Line
                d="M86 76h22M86 84h22M86 92h22"
                color={colors.grey}
                width={3}
            />
            <circle cx={120} cy={84} r={8} fill={colors.metal} />
            <rect
                x={82}
                y={52}
                width={42}
                height={16}
                rx={7}
                fill={colors.shade}
            />
            <circle cx={102} cy={119} r={9} fill={colors.dark} />
        </>
    );
}

function WheelLoader() {
    return (
        <>
            <Line d="M52 92V40M96 92V40" color={colors.dark} width={6} />
            <path d="M40 30h68q5 0 5 11H40z" fill={colors.body} />
            <path d="M62 78h20v18H62z" fill={colors.dark} />
            <path d="M60 58h7v38h-7z" fill={colors.dark} />
            <path
                d="M22 100q0-10 10-10h66v42H28q-6 0-6-8z"
                fill={colors.body}
            />
            <path d="M22 100q0-10 10-10h66v8H22z" fill={colors.light} />
            <path d="M30 104h18v14H30z" fill={colors.dark} />
            <path d="M102 104h34q6 0 6 8v20h-40z" fill={colors.shade} />
            <MovingPart origin="112px 108px">
                <Line d="M112 106 160 122" color={colors.body} width={12} />
                <Line d="M114 103 156 117" color={colors.light} width={3} />
                <path
                    d="M152 100l10-2q4 26 34 40v10h-40q-12-24-4-48z"
                    fill={colors.dark}
                />
            </MovingPart>
            <Wheel x={52} y={138} radius={22} />
            <Wheel x={124} y={138} radius={22} />
        </>
    );
}

function Rammer() {
    return (
        <>
            <Line d="M88 88 48 70V46h62" color={colors.dark} width={8} />
            <path d="M66 146h64q10 4 12 14H60q0-10 6-14z" fill={colors.dark} />
            {[112, 122, 132].map((top) => (
                <rect
                    key={top}
                    x={80}
                    y={top}
                    width={38}
                    height={11}
                    rx={5}
                    fill={colors.grey}
                />
            ))}
            <path d="M84 142h30v8H84z" fill={colors.dark} />
            <path
                d="M72 78q0-10 10-10h38q10 0 10 10v34H72z"
                fill={colors.body}
            />
            <path d="M72 78q0-10 10-10h38q8 0 10 8H72z" fill={colors.light} />
            <rect
                x={126}
                y={76}
                width={28}
                height={30}
                rx={5}
                fill={colors.dark}
            />
            <Line
                d="M133 84h14M133 91h14M133 98h14"
                color={colors.grey}
                width={3}
            />
            <rect
                x={82}
                y={52}
                width={40}
                height={18}
                rx={8}
                fill={colors.shade}
            />
        </>
    );
}

function ConcreteMixer() {
    return (
        <>
            <Line
                d="M100 96 58 156M106 96l42 60M66 144h76"
                color={colors.grey}
                width={8}
            />
            <MovingPart origin="104px 80px">
                <path
                    d="M46 60 92 34l48 22 8 40-26 26-44-4-30-30z"
                    fill={colors.body}
                />
                <path
                    d="M46 60 92 34l48 22 2 9-48-18-46 24z"
                    fill={colors.light}
                />
                <path
                    d="M80 118l42 4 26-26-3-14-28 28-50-7z"
                    fill={colors.shade}
                />
                <Line d="M94 47 104 120" color={colors.dark} width={6} />
                <ellipse
                    cx={50}
                    cy={75}
                    rx={9}
                    ry={18}
                    transform="rotate(-24 50 75)"
                    fill={colors.dark}
                />
            </MovingPart>
            <Wheel x={58} y={146} radius={15} />
            <circle
                cx={160}
                cy={98}
                r={15}
                fill="none"
                stroke={colors.dark}
                strokeWidth={6}
            />
        </>
    );
}

function Generator() {
    return (
        <>
            <rect
                x={32}
                y={66}
                width={136}
                height={88}
                rx={16}
                fill="none"
                stroke={colors.dark}
                strokeWidth={9}
            />
            <rect
                x={60}
                y={56}
                width={80}
                height={24}
                rx={10}
                fill={colors.shade}
            />
            <rect
                x={90}
                y={50}
                width={20}
                height={9}
                rx={4}
                fill={colors.dark}
            />
            <rect
                x={44}
                y={80}
                width={112}
                height={64}
                rx={7}
                fill={colors.body}
            />
            <path d="M44 87q0-7 7-7h98q7 0 7 7v2H44z" fill={colors.light} />
            <rect
                x={54}
                y={96}
                width={44}
                height={38}
                rx={5}
                fill={colors.dark}
            />
            {[66, 86].map((left) => (
                <circle
                    key={left}
                    cx={left}
                    cy={108}
                    r={6}
                    fill={colors.glass}
                />
            ))}
            <circle cx={66} cy={124} r={4} fill={colors.orange} />
            <Line d="M78 124h14" color={colors.metal} width={3} />
            <Line
                d="M110 100h36M110 109h36M110 118h36M110 127h36"
                color={colors.shade}
                width={4}
            />
            <path d="M46 152h16v9H46zM138 152h16v9h-16z" fill={colors.dark} />
        </>
    );
}

const drawings: Record<MachineKind, () => ReactNode> = {
    boom_lift: BoomLift,
    scissor_lift: ScissorLift,
    mini_excavator: MiniExcavator,
    plate_compactor: PlateCompactor,
    wheel_loader: WheelLoader,
    rammer: Rammer,
    concrete_mixer: ConcreteMixer,
    generator: Generator,
};

type MachineDrawingProps = { kind: MachineKind };

/**
 * Draws a kind of machine. It fills the width it gets and is hidden from screen readers, so always
 * show the name next to it. Every machine stands on the same line, whatever its size.
 */
export function MachineDrawing({ kind }: MachineDrawingProps) {
    const Drawing = drawings[kind];
    return (
        <svg
            viewBox="0 0 200 170"
            aria-hidden="true"
            className="block h-auto w-full overflow-visible"
        >
            <ellipse
                cx={98}
                cy={161}
                rx={84}
                ry={6}
                fill="#06181c"
                opacity={0.35}
            />
            <Drawing />
        </svg>
    );
}
