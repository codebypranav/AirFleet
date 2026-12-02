"use client";

import { useState } from 'react';

// Keys match WALKAROUND_PARTS in backend/flights/models.py.
export const WALKAROUND_PARTS = {
    propeller: 'Propeller',
    cowling: 'Engine cowling',
    left_wing: 'Left wing',
    right_wing: 'Right wing',
    left_aileron: 'Left aileron',
    right_aileron: 'Right aileron',
    left_flap: 'Left flap',
    right_flap: 'Right flap',
    fuselage: 'Fuselage',
    horizontal_stabilizer: 'Horizontal stabilizer / elevator',
    vertical_stabilizer: 'Vertical stabilizer / rudder',
    nose_gear: 'Nose gear',
    left_main_gear: 'Left main gear',
    right_main_gear: 'Right main gear',
    pitot_static: 'Pitot / static',
    fuel: 'Fuel',
} as const;

export type WalkaroundPart = keyof typeof WALKAROUND_PARTS;
export type Findings = Record<string, string>;

// Top-down plane, nose up, so the pilot's left is the viewer's left. Later shapes sit on top of earlier ones.
const SHAPES: [WalkaroundPart, React.ReactElement][] = [
    ['horizontal_stabilizer', <rect key="hs" x="60" y="168" width="80" height="16" rx="3" />],
    ['left_wing', <rect key="lw" x="14" y="62" width="78" height="20" rx="4" />],
    ['right_wing', <rect key="rw" x="108" y="62" width="78" height="20" rx="4" />],
    ['left_aileron', <rect key="la" x="14" y="82" width="36" height="9" rx="2" />],
    ['left_flap', <rect key="lf" x="52" y="82" width="40" height="9" rx="2" />],
    ['right_flap', <rect key="rf" x="108" y="82" width="40" height="9" rx="2" />],
    ['right_aileron', <rect key="ra" x="150" y="82" width="36" height="9" rx="2" />],
    ['fuselage', <path key="fu" d="M89 40 H111 L106 186 H94 Z" />],
    ['vertical_stabilizer', <rect key="vs" x="97" y="158" width="6" height="36" rx="2" />],
    ['cowling', <rect key="co" x="89" y="16" width="22" height="26" rx="8" />],
    ['propeller', <rect key="pr" x="76" y="8" width="48" height="6" rx="3" />],
    ['nose_gear', <circle key="ng" cx="100" cy="50" r="4" />],
    ['left_main_gear', <circle key="lm" cx="80" cy="102" r="5" />],
    ['right_main_gear', <circle key="rm" cx="120" cy="102" r="5" />],
    ['pitot_static', <rect key="ps" x="30" y="52" width="4" height="12" rx="1" />],
    ['fuel', <circle key="f1" cx="44" cy="70" r="3.5" />],
    ['fuel', <circle key="f2" cx="156" cy="70" r="3.5" />],
];

export function Walkaround({ findings, onChange }: { findings: Findings; onChange: (findings: Findings) => void }) {
    const [selected, setSelected] = useState<WalkaroundPart>('propeller');
    const hasFinding = (part: WalkaroundPart) => Boolean(findings[part]?.trim());

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Mouse shortcut only: the part buttons beside it are the accessible controls. */}
            <svg viewBox="0 0 200 200" aria-hidden="true" className="w-full max-w-sm justify-self-center">
                {SHAPES.map(([part, shape]) => (
                    <g key={shape.key} data-part={part} onClick={() => setSelected(part)} fill={hasFinding(part) ? 'var(--color-rust)' : 'var(--color-graphite)'} stroke={part === selected ? 'var(--color-fern)' : 'var(--color-stone)'} strokeWidth={part === selected ? 2.5 : 1} className="cursor-pointer">
                        {shape}
                    </g>
                ))}
            </svg>
            <div>
                <div className="mb-3 flex flex-wrap gap-1.5">
                    {(Object.keys(WALKAROUND_PARTS) as WalkaroundPart[]).map((part) => (
                        <button
                            key={part}
                            type="button"
                            aria-pressed={part === selected}
                            onClick={() => setSelected(part)}
                            className={`rounded-full border px-2.5 py-1 text-xs ${hasFinding(part) ? 'bg-rust/25 text-bone' : 'text-ash'} ${part === selected ? 'border-fern ring-1 ring-fern' : hasFinding(part) ? 'border-rust' : 'border-line'}`}
                        >
                            {WALKAROUND_PARTS[part]}
                            {hasFinding(part) && <span className="sr-only"> (has a finding)</span>}
                        </button>
                    ))}
                </div>
                <label htmlFor="walkaround-note" className="field-label">{WALKAROUND_PARTS[selected]} finding</label>
                <textarea
                    id="walkaround-note"
                    rows={4}
                    maxLength={1000}
                    value={findings[selected] ?? ''}
                    onChange={(e) => onChange({ ...findings, [selected]: e.target.value })}
                    placeholder="Leave blank if nothing to note."
                    className="field-input"
                />
            </div>
        </div>
    );
}
