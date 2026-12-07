// Length/area formatting for the unit picked in Settings. Values come in as centimetres.
export const UNITS = [
    { key: "m", label: "Metres" },
    { key: "cm", label: "Centimetres" },
    { key: "ft", label: "Feet & inches" },
];
const CM_PER_INCH = 2.54;
/** 450 -> "4.5 m" | "450 cm" | `14' 9"` */
export function fmtLen(cm, unit) {
    if (unit === "cm")
        return `${Math.round(cm)} cm`;
    if (unit === "m")
        return `${Math.round(cm / 10) / 10} m`;
    const totalIn = Math.round(cm / CM_PER_INCH);
    const ft = Math.floor(totalIn / 12);
    const inch = totalIn % 12;
    return inch ? `${ft}' ${inch}"` : `${ft}'`;
}
/** Square metres in, formatted for the unit (ft² for imperial). */
export function fmtArea(m2, unit) {
    if (unit === "ft")
        return `${Math.round(m2 * 10.7639)} ft²`;
    return `${Math.round(m2 * 10) / 10} m²`;
}
