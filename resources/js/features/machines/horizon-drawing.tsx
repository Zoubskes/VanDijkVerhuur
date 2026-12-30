/**
 * The harbour behind the yard. It fills its parent and keeps the ground at the bottom.
 */
export function HorizonDrawing() {
    return (
        <svg
            viewBox="0 0 1400 560"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            className="absolute inset-0 -z-10 size-full"
        >
            <circle cx={1090} cy={210} r={118} fill="#fff0b8" />
            <circle cx={1090} cy={210} r={168} fill="#fff0b8" opacity={0.14} />
            <g fill="#2c7a7d">
                <path d="M0 420h90v-60h70v90h60v-130h80v120h90v-60h120v80h140v-110h60v90h120v-70h90v100h140v-140h70v110h130v-60h140v180H0z" />
            </g>
            <g stroke="#2b7d80" strokeWidth={7} fill="none">
                <path d="M820 470V120M740 128h330M820 92 742 128M820 92l248 36M820 92v36M1010 128v90" />
            </g>
            <path d="M996 218h28v20h-28zM742 128h34v30h-34z" fill="#2b7d80" />
            <g fill="#1d6469">
                <path d="M880 330 1060 268l180 62v230H880z" />
                <path d="M0 470 200 430l260 40 220-30 200 30 520-20v110H0z" />
            </g>
            <path d="M930 372h260v120H930z" fill="#0b4a55" />
            <path
                d="M930 392h260M930 412h260M930 432h260M930 452h260"
                stroke="#1d6469"
                strokeWidth={4}
            />
        </svg>
    );
}
