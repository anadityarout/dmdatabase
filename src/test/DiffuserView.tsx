// @ts-nocheck
import React from "react";
import { Container } from "../assets/Container";
import {
    calculateDiffuser,
    DEFAULT_DIFFUSER_PAYLOAD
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

    if (performance?.lux_note) {
        notes.push({
            title: performance?.lux_average == null ? "Lux average unavailable" : "Lux average note",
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

const EngineeringDashboard = ({ result, validation, warnings, performance, beam, diagram, material, rawResult, showRaw, setShowRaw }) => {
    const hardFailures = deriveHardFailures(result, validation);
    const notes = buildExplanations(result, validation);
    const ugr = performance?.ugr;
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
    const [payload, setPayload] = React.useState(
        JSON.stringify(DEFAULT_DIFFUSER_PAYLOAD, null, 2)
    );
    const [loading, setLoading] = React.useState(false);
    const [result, setResult] = React.useState<any>(null);
    const [rawResult, setRawResult] = React.useState("");
    const [error, setError] = React.useState("");
    const [showRaw, setShowRaw] = React.useState(false);
    const [activeView, setActiveView] = React.useState<"dashboard" | "traffic" | "split">("dashboard");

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
