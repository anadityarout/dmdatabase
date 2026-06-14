// @ts-nocheck
import React from "react";
import { Container } from "../assets/Container";
import {
    calculateDiffuser,
    DEFAULT_DIFFUSER_PAYLOAD,
    DIFFUSER_PRESET_OPTIONS,
    getDiffuserPresetPayload
} from "../network/Diffuser";

const panelStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #d9d9d9",
    borderRadius: 10,
    padding: 16,
    boxSizing: "border-box" as const,
};

const labelStyle = {
    fontSize: 12,
    color: "#666",
    textTransform: "uppercase" as const,
    letterSpacing: 0.4,
};

const valueStyle = {
    fontSize: 20,
    fontWeight: 700,
    color: "#1b1b1b",
};

const statusPill = (kind: "PASS" | "WARNING" | "FAIL") => {
    const config =
        kind === "PASS"
            ? { color: "#155724", background: "#d4edda", border: "#9dd3ab" }
            : kind === "WARNING"
            ? { color: "#8a5b00", background: "#fff4d6", border: "#f1d27a" }
            : { color: "#721c24", background: "#f8d7da", border: "#e8a8af" };

    return {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        color: config.color,
        backgroundColor: config.background,
        border: `1px solid ${config.border}`,
    };
};

const metricRow = (label: string, value: any) => (
    <div
        key={label}
        style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 12,
            padding: "8px 0",
            borderBottom: "1px solid #efefef",
        }}
    >
        <div style={{ color: "#555" }}>{label}</div>
        <div style={{ fontWeight: 600, color: "#111", textAlign: "right" }}>{value}</div>
    </div>
);

const formatValue = (value: any) => {
    if (value === null || value === undefined) return "N/A";
    if (typeof value === "number") return Number.isInteger(value) ? String(value) : value.toFixed(2);
    if (typeof value === "boolean") return value ? "Yes" : "No";
    return String(value);
};

const buildExplanations = (result: any, validation: any[]) => {
    const notes: { title: string; text: string }[] = [];
    const performance = result?.performance;
    const ugr = performance?.ugr;

    if (ugr?.lower == null && ugr?.upper == null) {
        notes.push({
            title: "UGR unavailable",
            text: ugr?.method_note || "UGR is unavailable for this result.",
        });
    }

    if (ugr?.shape_estimate && ugr?.method_note) {
        notes.push({
            title: "UGR estimate note",
            text: ugr.method_note,
        });
    }

    if (performance?.lux_average == null && performance?.lux_note) {
        notes.push({
            title: "Lux average unavailable",
            text: performance.lux_note,
        });
    }

    if (performance?.film_sag_note) {
        notes.push({
            title: "Film sag note",
            text: performance.film_sag_note,
        });
    }

    const imagingCheck = validation.find((item: any) => String(item.name).toLowerCase().includes("led imaging"));
    if (imagingCheck) {
        notes.push({
            title: "LED imaging note",
            text: "LED imaging risk is an advisory design note. It indicates the need to review air gap versus pitch, not necessarily that the diffuser is unusable.",
        });
    }

    return notes;
};

const deriveStatus = (validation: any[]) => {
    const hardFailures = validation.filter((item) => item.passed === false && item.warning !== true);
    const warningOnly = validation.filter((item) => item.warning === true);

    if (hardFailures.length > 0) {
        return "FAIL";
    }
    if (warningOnly.length > 0) {
        return "WARNING";
    }
    return "PASS";
};

const deriveHardFailures = (result: any, validation: any[]) => {
    if (Array.isArray(result?.hard_failures) && result.hard_failures.length > 0) {
        return result.hard_failures;
    }
    return validation
        .filter((item: any) => item.passed === false && item.warning !== true)
        .map((item: any) => item.detail);
};

const getUgrValidation = (validation: any[]) =>
    validation.find((item: any) => String(item.name).toLowerCase().includes("ugr limit"));

const tabButtonStyle = (active: boolean) => ({
    padding: "10px 14px",
    borderRadius: 999,
    border: active ? "1px solid #0d5cab" : "1px solid #cfd6de",
    backgroundColor: active ? "#e8f1fb" : "#ffffff",
    color: active ? "#0d5cab" : "#333",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
});

const summaryCardGrid = (children: React.ReactNode) => (
    <div
        style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 16,
        }}
    >
        {children}
    </div>
);

const buildValidationRows = (validation: any[]) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {validation.map((item: any, index: number) => {
            const state = item.passed ? "PASS" : item.warning ? "WARNING" : "FAIL";
            const stateColor =
                state === "PASS" ? "#1d7a34" : state === "WARNING" ? "#a15c00" : "#b42318";
            const stateBg =
                state === "PASS" ? "#e7f6ea" : state === "WARNING" ? "#fff4e5" : "#fdecea";

            return (
                <div
                    key={`${item.name}-${index}`}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "160px 1fr",
                        gap: 14,
                        padding: 12,
                        border: "1px solid #ececec",
                        borderRadius: 8,
                        backgroundColor: "#fafafa",
                    }}
                >
                    <div>
                        <span
                            style={{
                                display: "inline-flex",
                                padding: "4px 8px",
                                borderRadius: 999,
                                fontSize: 12,
                                fontWeight: 700,
                                color: stateColor,
                                backgroundColor: stateBg,
                            }}
                        >
                            {state}
                        </span>
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{item.name}</div>
                        <div style={{ color: "#555" }}>{item.detail}</div>
                    </div>
                </div>
            );
        })}
    </div>
);

const traceFormulaStyle = {
    marginTop: 8,
    padding: 10,
    backgroundColor: "#f7f8fa",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    fontFamily: "Consolas, monospace",
    fontSize: 12,
    whiteSpace: "pre-wrap" as const,
    color: "#334155",
    lineHeight: 1.5,
};

const traceBlock = (title: string, formula: string, resultValue: any) => (
    <div style={{ padding: "10px 0", borderBottom: "1px solid #efefef" }} key={title}>
        <div style={{ fontWeight: 700, color: "#111" }}>{title}</div>
        <div style={traceFormulaStyle}>{formula}</div>
        <div style={{ marginTop: 6, fontWeight: 700, color: "#0f172a" }}>
            Result: {formatValue(resultValue)}
        </div>
    </div>
);

const CalculationTraceView = ({ result, performance, beam, diagram, material, inputPayload }) => {
    const ugr = performance?.ugr;
    const space = inputPayload?.space ?? {};
    const luminaire = inputPayload?.luminaire ?? {};
    const zone = inputPayload?.zone ?? {};

    const throwMm = Number(space?.ceiling_height_mm ?? 0) - Number(space?.workplane_height_mm ?? 0);
    const boardLength = Number(luminaire?.board_length_mm ?? 0);
    const boardWidth = Number(luminaire?.board_width_mm ?? 0);
    const pitchX = Number(luminaire?.csp_pitch_x_mm ?? 0);
    const pitchY = Number(luminaire?.csp_pitch_y_mm ?? 0);
    const lumensPerCsp = Number(luminaire?.lumens_per_csp ?? 0);
    const zoneLength = Number(zone?.length_mm ?? 0);
    const zoneWidth = Number(zone?.width_mm ?? zone?.length_mm ?? 0);
    const materialN = Number(material?.n ?? 0);
    const transmission = Number(material?.transmission_pct ?? 0) / 100;
    const ledCols = pitchX > 0 ? Math.max(1, Math.floor(boardLength / pitchX)) : 0;
    const ledRows = pitchY > 0 ? Math.max(1, Math.floor(boardWidth / pitchY)) : 0;
    const ledCount = ledCols * ledRows;
    const totalLumens = lumensPerCsp > 0 ? lumensPerCsp * ledCount * transmission : null;
    const zoneAreaM2 = zoneLength > 0 && zoneWidth > 0 ? (zoneLength * zoneWidth) / 1e6 : null;
    const boardAreaM2 = boardLength > 0 && boardWidth > 0 ? (boardLength * boardWidth) / 1e6 : null;
    const boardLuminance =
        totalLumens !== null && boardAreaM2 ? totalLumens / (Math.PI * boardAreaM2) : null;
    const backgroundLuminance =
        performance?.lux_average != null ? (performance.lux_average * 0.2) / Math.PI : null;
    const solidAngle =
        boardAreaM2 && throwMm > 0 ? boardAreaM2 / Math.max((throwMm / 1000) ** 2, 0.25) : null;

    const sections = [
        {
            title: "Geometry",
            blocks: [
                traceBlock(
                    "Throw",
                    `throw_mm = ceiling_height_mm - workplane_height_mm\n= ${space?.ceiling_height_mm} - ${space?.workplane_height_mm}`,
                    result?.throw_mm
                ),
                traceBlock(
                    "Tilt",
                    `tilt_angle_deg = atan2(sqrt(offset_x^2 + offset_y^2), throw_mm)\n= atan2(sqrt(${zone?.offset_x_mm}^2 + ${zone?.offset_y_mm}^2), ${result?.throw_mm})`,
                    result?.tilt_angle_deg
                ),
                traceBlock(
                    "Zone center / extents",
                    `zone centre and near/far coordinates are derived from board centre + zone offsets + zone size`,
                    `${formatValue(diagram?.zone_centre_x)}, ${formatValue(diagram?.zone_centre_y)}`
                ),
            ],
        },
        {
            title: "Beam / TIR",
            blocks: [
                traceBlock(
                    "Beam angles",
                    `x_near = atan2(zone_near_x, throw)\nx_far = atan2(zone_far_x, throw)\ny_near = atan2(zone_near_y, throw)\ny_far = atan2(zone_far_y, throw)`,
                    `X ${formatValue(beam?.x_near_deg)} -> ${formatValue(beam?.x_far_deg)}, Y ${formatValue(beam?.y_near_deg)} -> ${formatValue(beam?.y_far_deg)}`
                ),
                traceBlock(
                    "Max angle",
                    `max_angle_deg = max(|x_near|, |x_far|, |y_near|, |y_far|)`,
                    beam?.max_angle_deg
                ),
                traceBlock(
                    "TIR headroom",
                    `tir_headroom_deg = tir_limit_deg - max_angle_deg\n= ${beam?.tir_limit_deg} - ${beam?.max_angle_deg}`,
                    beam?.tir_headroom_deg
                ),
            ],
        },
        {
            title: "Material / Transmission",
            blocks: [
                traceBlock(
                    "Material selection",
                    `material is auto-selected from mode, max angle, board span, lumens, CSP size, and air gap`,
                    `${formatValue(material?.selected)} (${formatValue(material?.name)})`
                ),
                traceBlock(
                    "Transmission",
                    `transmission = ${material?.transmission_pct}% = ${transmission.toFixed(3)}`,
                    material?.transmission_pct
                ),
            ],
        },
        {
            title: "Uniformity / Surface",
            blocks: [
                traceBlock(
                    "Uniformity",
                    `u0_lower / u0_upper come from the diffuser engine heightmap result`,
                    `${formatValue(performance?.u0_lower)} -> ${formatValue(performance?.u0_upper)}`
                ),
                traceBlock(
                    "Surface depth",
                    `surface_depth_mm = actual_d returned by heightmap solver`,
                    result?.surface_depth_mm
                ),
            ],
        },
        {
            title: "UGR / Lux",
            blocks: [
                traceBlock(
                    "LED count",
                    `nc = floor(board_length_mm / pitch_x_mm)\n= floor(${boardLength} / ${pitchX}) = ${ledCols}\n` +
                    `nr = floor(board_width_mm / pitch_y_mm)\n= floor(${boardWidth} / ${pitchY}) = ${ledRows}\n` +
                    `led_count = nc * nr = ${ledCols} * ${ledRows}`,
                    ledCount
                ),
                traceBlock(
                    "Total lumens through optic",
                    totalLumens !== null
                        ? `total_lumens = lumens_per_csp * led_count * transmission\n= ${lumensPerCsp} * ${ledCount} * ${transmission.toFixed(3)}`
                        : `lumens_per_csp not provided, so absolute lux/UGR chain is unavailable`,
                    totalLumens
                ),
                traceBlock(
                    "Lux average",
                    totalLumens !== null && zoneAreaM2
                        ? `lux_average = total_lumens / zone_area_m2\nzone_area_m2 = (${zoneLength} * ${zoneWidth}) / 1e6 = ${zoneAreaM2.toFixed(4)}\n= ${formatValue(totalLumens)} / ${zoneAreaM2.toFixed(4)}`
                        : formatValue(performance?.lux_note),
                    performance?.lux_average
                ),
                traceBlock(
                    "Absolute UGR inputs",
                    boardLuminance !== null && backgroundLuminance !== null && solidAngle !== null
                        ? `board_area_m2 = (${boardLength} * ${boardWidth}) / 1e6 = ${boardAreaM2?.toFixed(4)}\n` +
                          `L_array = total_lumens / (pi * board_area_m2) = ${boardLuminance.toFixed(2)} cd/m^2\n` +
                          `L_background = lux_average * 0.20 / pi = ${backgroundLuminance.toFixed(2)} cd/m^2\n` +
                          `omega = board_area_m2 / throw_m^2 = ${solidAngle.toFixed(5)} sr`
                        : formatValue(ugr?.method_note),
                    `${formatValue(ugr?.lower)} -> ${formatValue(ugr?.upper)}`
                ),
                traceBlock(
                    "UGR result",
                    ugr?.shape_estimate
                        ? `shape estimate based on max beam angle and TIR headroom\n${formatValue(ugr?.method_note)}`
                        : `UGR = 8 * log10(0.25 / Lb * L_array^2 * omega)\nReturned as lower/upper bound range`,
                    `${formatValue(ugr?.lower)} -> ${formatValue(ugr?.upper)}`
                ),
            ],
        },
        {
            title: "Loss / Mechanical",
            blocks: [
                traceBlock(
                    "Fresnel loss",
                    `fresnel_loss_pct = (1 - fresnel_T(n)) * 100\nn = ${materialN}`,
                    performance?.fresnel_loss_pct
                ),
                traceBlock(
                    "Chromatic fringing",
                    `chromatic fringing is computed from max angle, refractive index, Abbe number, and throw`,
                    performance?.chromatic_fringing_mm
                ),
                traceBlock(
                    "Film sag",
                    `film sag is computed from span, thickness, modulus, and density\n${formatValue(performance?.film_sag_note)}`,
                    `${formatValue(performance?.film_sag_short_mm)} / ${formatValue(performance?.film_sag_long_mm)}`
                ),
            ],
        },
        {
            title: "Outcome",
            blocks: [
                traceBlock(
                    "Overall status",
                    `overall_status is derived from hard failures vs warnings`,
                    result?.overall_status
                ),
                traceBlock(
                    "Hard failures / warnings",
                    `hard_failures = validation items with passed=false and warning=false\nwarnings = advisory items from validation`,
                    `Hard failures: ${Array.isArray(result?.hard_failures) ? result.hard_failures.length : 0}, warnings: ${Array.isArray(result?.warnings) ? result.warnings.length : 0}`
                ),
            ],
        },
    ];

    return (
        <>
            <div style={{ ...panelStyle, padding: 24 }}>
                <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Calculation Trace</div>
                <div style={{ color: "#555", lineHeight: 1.6 }}>
                    This view exposes the values the Lambda returned for each major calculation area. It is a result trace, not a step-by-step symbolic derivation.
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                {sections.map((section) => (
                    <div key={section.title} style={panelStyle}>
                        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{section.title}</div>
                        {section.blocks}
                    </div>
                ))}
            </div>
        </>
    );
};

const EngineeringDashboard = ({ result, validation, warnings, performance, beam, diagram, material, rawResult, showRaw, setShowRaw }) => {
    const hardFailures = deriveHardFailures(result, validation);
    const notes = buildExplanations(result, validation);
    const ugr = performance?.ugr;
    const ugrValidation = getUgrValidation(validation);
    return (
    <>
        {summaryCardGrid(
            <>
                <div style={panelStyle}>
                    <div style={labelStyle}>Overall Status</div>
                    <div style={{ marginTop: 10 }}>
                        <span style={statusPill(result.overall_status || (result.overall_pass ? "PASS" : "FAIL"))}>
                            {result.overall_status || (result.overall_pass ? "PASS" : "FAIL")}
                        </span>
                    </div>
                </div>
                <div style={panelStyle}>
                    <div style={labelStyle}>Reference</div>
                    <div style={{ ...valueStyle, fontSize: 18, marginTop: 10 }}>{result.reference_number}</div>
                </div>
                <div style={panelStyle}>
                    <div style={labelStyle}>Material</div>
                    <div style={{ ...valueStyle, fontSize: 18, marginTop: 10 }}>{material?.selected ?? "N/A"}</div>
                </div>
                <div style={panelStyle}>
                    <div style={labelStyle}>Surface Depth</div>
                    <div style={{ ...valueStyle, fontSize: 18, marginTop: 10 }}>{result.surface_depth_mm ?? "N/A"}</div>
                </div>
            </>
        )}

        <div style={{ ...panelStyle, borderColor: "#f1d27a", backgroundColor: "#fffaf0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                <div>
                    <div style={{ ...labelStyle, color: "#8a5b00" }}>UGR Compliance</div>
                    <div style={{ ...valueStyle, marginTop: 8 }}>
                        {formatValue(ugr?.lower)} - {formatValue(ugr?.upper)} vs {formatValue(ugr?.limit)}
                    </div>
                    <div style={{ color: "#7c5a15", marginTop: 8, lineHeight: 1.5 }}>
                        {ugrValidation?.detail || ugr?.method_note}
                    </div>
                </div>
                <span style={statusPill(ugr?.pass_result ? "PASS" : "WARNING")}>
                    {ugr?.pass_result ? "UGR PASS" : "UGR WARNING"}
                </span>
            </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Geometry</div>
                {metricRow("Throw (mm)", formatValue(result.throw_mm))}
                {metricRow("Tilt (deg)", formatValue(result.tilt_angle_deg))}
                {metricRow("Grid Resolution (mm)", formatValue(result.grid_resolution_mm))}
                {metricRow("Zone Centre X", formatValue(diagram?.zone_centre_x))}
                {metricRow("Zone Centre Y", formatValue(diagram?.zone_centre_y))}
            </div>
            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Beam</div>
                {metricRow("X Near (deg)", formatValue(beam?.x_near_deg))}
                {metricRow("X Far (deg)", formatValue(beam?.x_far_deg))}
                {metricRow("Y Near (deg)", formatValue(beam?.y_near_deg))}
                {metricRow("Y Far (deg)", formatValue(beam?.y_far_deg))}
                {metricRow("Max Angle (deg)", formatValue(beam?.max_angle_deg))}
                {metricRow("TIR Limit (deg)", formatValue(beam?.tir_limit_deg))}
                {metricRow("TIR Headroom (deg)", formatValue(beam?.tir_headroom_deg))}
            </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Performance</div>
                {metricRow("U0 Lower", formatValue(performance?.u0_lower))}
                {metricRow("U0 Upper", formatValue(performance?.u0_upper))}
                {metricRow("U0 Target", formatValue(performance?.u0_target))}
                {metricRow("U0 Pass", formatValue(performance?.u0_pass))}
                {metricRow("UGR Lower", formatValue(ugr?.lower))}
                {metricRow("UGR Upper", formatValue(ugr?.upper))}
                {metricRow("UGR Limit", formatValue(ugr?.limit))}
                {metricRow("UGR Pass", formatValue(ugr?.pass_result))}
                {metricRow("UGR Method", ugr?.shape_estimate ? "Estimated" : "Absolute")}
                {metricRow("Lux Average", formatValue(performance?.lux_average))}
                {metricRow("Fringing (mm)", formatValue(performance?.chromatic_fringing_mm))}
                {metricRow("Fresnel Loss (%)", formatValue(performance?.fresnel_loss_pct))}
                {metricRow("Sag Short (mm)", formatValue(performance?.film_sag_short_mm))}
                {metricRow("Sag Long (mm)", formatValue(performance?.film_sag_long_mm))}
            </div>
            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Material</div>
                {metricRow("Selected", formatValue(material?.selected))}
                {metricRow("Name", formatValue(material?.name))}
                {metricRow("n", formatValue(material?.n))}
                {metricRow("Abbe", formatValue(material?.abbe))}
                {metricRow("Transmission %", formatValue(material?.transmission_pct))}
                <div style={{ paddingTop: 8, color: "#555", lineHeight: 1.5 }}>{material?.reason}</div>
            </div>
        </div>

        <div style={panelStyle}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Validation</div>
            {buildValidationRows(validation)}
        </div>

        <div style={panelStyle}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Warnings</div>
            {warnings.length > 0 ? (
                <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.6 }}>
                    {warnings.map((warning: string, index: number) => (
                        <li key={`${warning}-${index}`}>{warning}</li>
                    ))}
                </ul>
            ) : (
                <div style={{ color: "#555" }}>No warnings.</div>
            )}
        </div>

            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Hard Failures</div>
                {hardFailures.length > 0 ? (
                    <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.6 }}>
                        {hardFailures.map((item: any, index: number) => (
                            <li key={`${item}-${index}`}>
                                {typeof item === "string" ? item : `${item.name}: ${item.detail}`}
                            </li>
                        ))}
                    </ul>
                ) : (
                <div style={{ color: "#555" }}>No non-warning blockers identified from the current validation set.</div>
            )}
        </div>

        <div style={panelStyle}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Calculation Notes</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {notes.map((note, index) => (
                    <div key={`${note.title}-${index}`} style={{ padding: 12, border: "1px solid #ececec", borderRadius: 8, backgroundColor: "#fafafa" }}>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>{note.title}</div>
                        <div style={{ color: "#555", lineHeight: 1.5 }}>{note.text}</div>
                    </div>
                ))}
            </div>
        </div>

        <div style={panelStyle}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ fontSize: 18, fontWeight: 700 }}>Raw Response</div>
                <button onClick={() => setShowRaw((prev: boolean) => !prev)} style={{ padding: "6px 10px", fontSize: 13 }}>
                    {showRaw ? "Hide" : "Show"}
                </button>
            </div>
            {showRaw && (
                <pre style={{ width: "100%", minHeight: 260, margin: 0, padding: 12, overflow: "auto", textAlign: "left", backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: 6, boxSizing: "border-box" }}>
                    {rawResult}
                </pre>
            )}
        </div>
    </>
    );
};

const TrafficLightView = ({ result, validation, warnings, performance, beam, material }) => {
    const status = result?.overall_status || deriveStatus(validation);
    const topIssues = validation.filter((item: any) => !item.passed || item.warning).slice(0, 4);
    const hardFailures = deriveHardFailures(result, validation);
    const notes = buildExplanations(result, validation);
    const ugr = performance?.ugr;
    const ugrValidation = getUgrValidation(validation);

    return (
        <>
            <div style={{ ...panelStyle, padding: 24 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                    <div>
                        <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 8 }}>{status}</div>
                        <div style={{ color: "#555" }}>
                            Ref {result.reference_number} | Material {material?.selected ?? "N/A"} | Throw {formatValue(result.throw_mm)} mm
                        </div>
                    </div>
                    <span style={statusPill(status)}>{status}</span>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
                <div style={panelStyle}>
                    <div style={labelStyle}>Uniformity</div>
                    <div style={{ ...valueStyle, marginTop: 10 }}>{formatValue(performance?.u0_lower)} - {formatValue(performance?.u0_upper)}</div>
                </div>
                <div style={panelStyle}>
                    <div style={labelStyle}>TIR Headroom</div>
                    <div style={{ ...valueStyle, marginTop: 10 }}>{formatValue(beam?.tir_headroom_deg)} deg</div>
                </div>
                <div style={panelStyle}>
                    <div style={labelStyle}>Fringing</div>
                    <div style={{ ...valueStyle, marginTop: 10 }}>{formatValue(performance?.chromatic_fringing_mm)} mm</div>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                <div style={panelStyle}>
                    <div style={labelStyle}>UGR</div>
                    <div style={{ ...valueStyle, marginTop: 10 }}>
                        {formatValue(ugr?.lower)} - {formatValue(ugr?.upper)}
                    </div>
                    <div style={{ color: "#666", marginTop: 6, fontSize: 13 }}>
                        {ugr?.shape_estimate ? "Estimated from beam geometry" : "Absolute board-luminance method"}
                    </div>
                    {ugrValidation?.detail && (
                        <div style={{ color: "#8a5b00", marginTop: 8, fontSize: 13, lineHeight: 1.5 }}>
                            {ugrValidation.detail}
                        </div>
                    )}
                </div>
                <div style={panelStyle}>
                    <div style={labelStyle}>Lux Average</div>
                    <div style={{ ...valueStyle, marginTop: 10 }}>
                        {formatValue(performance?.lux_average)}
                    </div>
                </div>
            </div>

            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Top Issues</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {topIssues.map((item: any, index: number) => {
                        const statusLabel = item.passed ? "PASS" : item.warning ? "WARNING" : "FAIL";
                        return (
                            <div key={`${item.name}-${index}`} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: 12, borderRadius: 8, backgroundColor: "#fafafa", border: "1px solid #ececec" }}>
                                <span style={statusPill(statusLabel === "WARNING" ? "WARNING" : statusLabel as any)}>{statusLabel}</span>
                                <div>
                                    <div style={{ fontWeight: 700 }}>{item.name}</div>
                                    <div style={{ color: "#555", marginTop: 4 }}>{item.detail}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div style={panelStyle}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Action Summary</div>
                <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.7 }}>
                    {warnings.length > 0 ? warnings.map((warning: string, index: number) => <li key={`${warning}-${index}`}>{warning}</li>) : <li>No follow-up actions suggested.</li>}
                </ul>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                <div style={panelStyle}>
                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Hard Failures</div>
                    {hardFailures.length > 0 ? (
                        <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.7 }}>
                            {hardFailures.map((item: any, index: number) => <li key={`${item}-${index}`}>{typeof item === "string" ? item : item.name}</li>)}
                        </ul>
                    ) : (
                        <div style={{ color: "#555" }}>No hard blockers identified.</div>
                    )}
                </div>
                <div style={panelStyle}>
                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Notes</div>
                    <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.7 }}>
                        {notes.map((note, index) => <li key={`${note.title}-${index}`}>{note.title}: {note.text}</li>)}
                    </ul>
                </div>
            </div>
        </>
    );
};

const SummaryDiagnosticsView = ({ result, validation, warnings, performance, beam, diagram, material, rawResult }) => {
    const [section, setSection] = React.useState<"summary" | "diagnostics">("summary");
    const status = result?.overall_status || deriveStatus(validation);
    const hardFailures = deriveHardFailures(result, validation);
    const notes = buildExplanations(result, validation);
    const ugr = performance?.ugr;
    const ugrValidation = getUgrValidation(validation);

    return (
        <>
            <div style={{ ...panelStyle, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                <div>
                    <div style={{ fontSize: 24, fontWeight: 800 }}>{result.reference_number}</div>
                    <div style={{ color: "#555", marginTop: 4 }}>Material {material?.selected ?? "N/A"} | Surface depth {formatValue(result.surface_depth_mm)} mm</div>
                </div>
                <span style={statusPill(status)}>{status}</span>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
                <button style={tabButtonStyle(section === "summary")} onClick={() => setSection("summary")}>Summary</button>
                <button style={tabButtonStyle(section === "diagnostics")} onClick={() => setSection("diagnostics")}>Diagnostics</button>
            </div>

            {section === "summary" ? (
                <>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
                        <div style={panelStyle}>
                            <div style={labelStyle}>Throw</div>
                            <div style={{ ...valueStyle, marginTop: 10 }}>{formatValue(result.throw_mm)} mm</div>
                        </div>
                        <div style={panelStyle}>
                            <div style={labelStyle}>Uniformity</div>
                            <div style={{ ...valueStyle, marginTop: 10 }}>{formatValue(performance?.u0_lower)} - {formatValue(performance?.u0_upper)}</div>
                        </div>
                        <div style={panelStyle}>
                            <div style={labelStyle}>TIR Headroom</div>
                            <div style={{ ...valueStyle, marginTop: 10 }}>{formatValue(beam?.tir_headroom_deg)} deg</div>
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                        <div style={panelStyle}>
                            <div style={labelStyle}>UGR</div>
                            <div style={{ ...valueStyle, marginTop: 10 }}>
                                {formatValue(ugr?.lower)} - {formatValue(ugr?.upper)}
                            </div>
                            <div style={{ color: "#666", marginTop: 6, fontSize: 13 }}>
                                {ugr?.shape_estimate ? "Estimated from beam geometry" : "Absolute board-luminance method"}
                            </div>
                            {ugrValidation?.detail && (
                                <div style={{ color: "#8a5b00", marginTop: 8, fontSize: 13, lineHeight: 1.5 }}>
                                    {ugrValidation.detail}
                                </div>
                            )}
                        </div>
                        <div style={panelStyle}>
                            <div style={labelStyle}>Lux Average</div>
                            <div style={{ ...valueStyle, marginTop: 10 }}>
                                {formatValue(performance?.lux_average)}
                            </div>
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                        <div style={panelStyle}>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Key Metrics</div>
                            {metricRow("Tilt (deg)", formatValue(result.tilt_angle_deg))}
                            {metricRow("Fringing (mm)", formatValue(performance?.chromatic_fringing_mm))}
                            {metricRow("Fresnel Loss (%)", formatValue(performance?.fresnel_loss_pct))}
                            {metricRow("Grid Resolution", formatValue(result.grid_resolution_mm))}
                        </div>
                        <div style={panelStyle}>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Follow-up</div>
                            {warnings.length > 0 ? (
                                <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.7 }}>
                                    {warnings.map((warning: string, index: number) => <li key={`${warning}-${index}`}>{warning}</li>)}
                                </ul>
                            ) : (
                                <div style={{ color: "#555" }}>No follow-up actions suggested.</div>
                            )}
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                        <div style={panelStyle}>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Hard Failures</div>
                            {hardFailures.length > 0 ? (
                                <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.7 }}>
                                    {hardFailures.map((item: any, index: number) => (
                                        <li key={`${item}-${index}`}>{typeof item === "string" ? item : `${item.name}: ${item.detail}`}</li>
                                    ))}
                                </ul>
                            ) : (
                                <div style={{ color: "#555" }}>No hard blockers identified.</div>
                            )}
                        </div>
                        <div style={panelStyle}>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Notes</div>
                            <ul style={{ margin: 0, paddingLeft: 20, color: "#555", lineHeight: 1.7 }}>
                                {notes.map((note, index) => (
                                    <li key={`${note.title}-${index}`}>{note.title}: {note.text}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16 }}>
                        <div style={panelStyle}>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Beam Diagnostics</div>
                            {metricRow("X Near", formatValue(beam?.x_near_deg))}
                            {metricRow("X Far", formatValue(beam?.x_far_deg))}
                            {metricRow("Y Near", formatValue(beam?.y_near_deg))}
                            {metricRow("Y Far", formatValue(beam?.y_far_deg))}
                            {metricRow("Max Angle", formatValue(beam?.max_angle_deg))}
                            {metricRow("TIR Limit", formatValue(beam?.tir_limit_deg))}
                        </div>
                        <div style={panelStyle}>
                            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Diagram Diagnostics</div>
                            {metricRow("Zone Centre X", formatValue(diagram?.zone_centre_x))}
                            {metricRow("Zone Centre Y", formatValue(diagram?.zone_centre_y))}
                            {metricRow("Zone Near X", formatValue(diagram?.zone_near_x))}
                            {metricRow("Zone Far X", formatValue(diagram?.zone_far_x))}
                            {metricRow("Zone Near Y", formatValue(diagram?.zone_near_y))}
                            {metricRow("Zone Far Y", formatValue(diagram?.zone_far_y))}
                        </div>
                    </div>

                    <div style={panelStyle}>
                        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Validation Checks</div>
                        {buildValidationRows(validation)}
                    </div>

                    <div style={panelStyle}>
                        <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Raw Response</div>
                        <pre style={{ width: "100%", minHeight: 260, margin: 0, padding: 12, overflow: "auto", textAlign: "left", backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: 6, boxSizing: "border-box" }}>
                            {rawResult}
                        </pre>
                    </div>
                </>
            )}
        </>
    );
};

export const DiffuserView = () => {
    const [selectedPreset, setSelectedPreset] = React.useState("baselineIndoor");
    const [payload, setPayload] = React.useState(
        JSON.stringify(DEFAULT_DIFFUSER_PAYLOAD, null, 2)
    );
    const [loading, setLoading] = React.useState(false);
    const [result, setResult] = React.useState<any>(null);
    const [rawResult, setRawResult] = React.useState("");
    const [error, setError] = React.useState("");
    const [showRaw, setShowRaw] = React.useState(false);
    const [activeView, setActiveView] = React.useState<"dashboard" | "traffic" | "split" | "trace">("dashboard");

    const onPresetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const nextPreset = event.target.value;
        setSelectedPreset(nextPreset);
        setPayload(JSON.stringify(getDiffuserPresetPayload(nextPreset), null, 2));
    };

    const onRun = async () => {
        setLoading(true);
        setError("");
        setResult(null);
        setRawResult("");

        try {
            const parsedPayload = JSON.parse(payload);
            const response = await calculateDiffuser(parsedPayload);
            setResult(response);
            setRawResult(JSON.stringify(response, null, 2));
        } catch (err) {
            setError(err instanceof Error ? err.message : String(err));
        } finally {
            setLoading(false);
        }
    };

    const validation = result?.validation ?? [];
    const warnings = result?.warnings ?? [];
    const performance = result?.performance;
    const beam = result?.beam;
    const diagram = result?.diagram;
    const material = result?.material;
    let parsedPayloadForView = null;
    try {
        parsedPayloadForView = JSON.parse(payload);
    } catch (_err) {
        parsedPayloadForView = null;
    }

    return (
        <Container
            direction="column"
            gap={16}
            style={{
                height: "100%",
                width: "100%",
                padding: 24,
                boxSizing: "border-box",
                alignItems: "flex-start",
                textAlign: "left",
                backgroundColor: "#f4f6f8",
                overflow: "auto",
            }}
        >
            <div style={{ fontSize: 28, fontWeight: 700 }}>Diffuser</div>
            <div style={{ fontSize: 14, color: "#444" }}>
                Endpoint: <code>https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/diffuser</code>
            </div>

            <div
                style={{
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: "minmax(380px, 460px) minmax(0, 1fr)",
                    gap: 20,
                    alignItems: "start",
                }}
            >
                <div style={{ ...panelStyle, position: "sticky", top: 0 }}>
                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
                        Request Payload
                    </div>
                    <div style={{ marginBottom: 12 }}>
                        <div style={{ ...labelStyle, marginBottom: 6 }}>Preset</div>
                        <select
                            value={selectedPreset}
                            onChange={onPresetChange}
                            style={{
                                width: "100%",
                                padding: "10px 12px",
                                border: "1px solid #bbb",
                                borderRadius: 6,
                                fontSize: 14,
                                backgroundColor: "#fff",
                                color: "#111",
                            }}
                        >
                            {DIFFUSER_PRESET_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <textarea
                        value={payload}
                        onChange={(event) => setPayload(event.target.value)}
                        spellCheck={false}
                        style={{
                            width: "100%",
                            minHeight: 520,
                            padding: 12,
                            fontFamily: "Consolas, monospace",
                            fontSize: 13,
                            border: "1px solid #bbb",
                            borderRadius: 6,
                            boxSizing: "border-box",
                            textAlign: "left",
                        }}
                    />
                    <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                        <button
                            onClick={onRun}
                            disabled={loading}
                            style={{ padding: "10px 16px", fontSize: 15, fontWeight: 600 }}
                        >
                            {loading ? "Running..." : "Run Diffuser Calculation"}
                        </button>
                    </div>

                    {error.length > 0 && (
                        <div
                            style={{
                                marginTop: 12,
                                whiteSpace: "pre-wrap",
                                color: "#a40000",
                                fontWeight: 600,
                            }}
                        >
                            {error}
                        </div>
                    )}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {result ? (
                        <>
                            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                                <button style={tabButtonStyle(activeView === "dashboard")} onClick={() => setActiveView("dashboard")}>
                                    Engineering Dashboard
                                </button>
                                <button style={tabButtonStyle(activeView === "traffic")} onClick={() => setActiveView("traffic")}>
                                    Traffic-Light Decision
                                </button>
                                <button style={tabButtonStyle(activeView === "split")} onClick={() => setActiveView("split")}>
                                    Summary + Diagnostics
                                </button>
                                <button style={tabButtonStyle(activeView === "trace")} onClick={() => setActiveView("trace")}>
                                    Calculation Trace
                                </button>
                            </div>

                            {activeView === "dashboard" && (
                                <EngineeringDashboard
                                    result={result}
                                    validation={validation}
                                    warnings={warnings}
                                    performance={performance}
                                    beam={beam}
                                    diagram={diagram}
                                    material={material}
                                    rawResult={rawResult}
                                    showRaw={showRaw}
                                    setShowRaw={setShowRaw}
                                />
                            )}

                            {activeView === "traffic" && (
                                <TrafficLightView
                                    result={result}
                                    validation={validation}
                                    warnings={warnings}
                                    performance={performance}
                                    beam={beam}
                                    material={material}
                                />
                            )}

                            {activeView === "split" && (
                                <SummaryDiagnosticsView
                                    result={result}
                                    validation={validation}
                                    warnings={warnings}
                                    performance={performance}
                                    beam={beam}
                                    diagram={diagram}
                                    material={material}
                                    rawResult={rawResult}
                                />
                            )}

                            {activeView === "trace" && (
                                <CalculationTraceView
                                    result={result}
                                    performance={performance}
                                    beam={beam}
                                    diagram={diagram}
                                    material={material}
                                    inputPayload={parsedPayloadForView}
                                />
                            )}
                        </>
                    ) : (
                        <div style={{ ...panelStyle, color: "#666" }}>
                            Run the diffuser calculation to compare all three response UI styles.
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
};
