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

const statusPill = (passed?: boolean) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    color: passed ? "#155724" : "#721c24",
    backgroundColor: passed ? "#d4edda" : "#f8d7da",
    border: `1px solid ${passed ? "#9dd3ab" : "#e8a8af"}`,
});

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
    if (value === null || value === undefined) {
        return "N/A";
    }
    if (typeof value === "number") {
        return Number.isInteger(value) ? String(value) : value.toFixed(2);
    }
    if (typeof value === "boolean") {
        return value ? "Yes" : "No";
    }
    return String(value);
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
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                                    gap: 16,
                                }}
                            >
                                <div style={panelStyle}>
                                    <div style={labelStyle}>Overall Status</div>
                                    <div style={{ marginTop: 10 }}>
                                        <span style={statusPill(result.overall_pass)}>
                                            {result.overall_pass ? "PASS" : "FAIL"}
                                        </span>
                                    </div>
                                </div>
                                <div style={panelStyle}>
                                    <div style={labelStyle}>Reference</div>
                                    <div style={{ ...valueStyle, fontSize: 18, marginTop: 10 }}>
                                        {result.reference_number}
                                    </div>
                                </div>
                                <div style={panelStyle}>
                                    <div style={labelStyle}>Material</div>
                                    <div style={{ ...valueStyle, fontSize: 18, marginTop: 10 }}>
                                        {material?.selected ?? "N/A"}
                                    </div>
                                </div>
                                <div style={panelStyle}>
                                    <div style={labelStyle}>Surface Depth</div>
                                    <div style={{ ...valueStyle, fontSize: 18, marginTop: 10 }}>
                                        {result.surface_depth_mm ?? "N/A"}
                                    </div>
                                </div>
                            </div>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                                    gap: 16,
                                }}
                            >
                                <div style={panelStyle}>
                                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                                        Geometry
                                    </div>
                                    {metricRow("Throw (mm)", formatValue(result.throw_mm))}
                                    {metricRow("Tilt (deg)", formatValue(result.tilt_angle_deg))}
                                    {metricRow("Grid Resolution (mm)", formatValue(result.grid_resolution_mm))}
                                    {metricRow("Zone Centre X", formatValue(diagram?.zone_centre_x))}
                                    {metricRow("Zone Centre Y", formatValue(diagram?.zone_centre_y))}
                                </div>

                                <div style={panelStyle}>
                                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                                        Beam
                                    </div>
                                    {metricRow("X Near (deg)", formatValue(beam?.x_near_deg))}
                                    {metricRow("X Far (deg)", formatValue(beam?.x_far_deg))}
                                    {metricRow("Y Near (deg)", formatValue(beam?.y_near_deg))}
                                    {metricRow("Y Far (deg)", formatValue(beam?.y_far_deg))}
                                    {metricRow("Max Angle (deg)", formatValue(beam?.max_angle_deg))}
                                    {metricRow("TIR Limit (deg)", formatValue(beam?.tir_limit_deg))}
                                    {metricRow("TIR Headroom (deg)", formatValue(beam?.tir_headroom_deg))}
                                </div>
                            </div>

                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                                    gap: 16,
                                }}
                            >
                                <div style={panelStyle}>
                                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                                        Performance
                                    </div>
                                    {metricRow("U0 Lower", formatValue(performance?.u0_lower))}
                                    {metricRow("U0 Upper", formatValue(performance?.u0_upper))}
                                    {metricRow("U0 Target", formatValue(performance?.u0_target))}
                                    {metricRow("U0 Pass", formatValue(performance?.u0_pass))}
                                    {metricRow("Fringing (mm)", formatValue(performance?.chromatic_fringing_mm))}
                                    {metricRow("Fresnel Loss (%)", formatValue(performance?.fresnel_loss_pct))}
                                    {metricRow("Sag Short (mm)", formatValue(performance?.film_sag_short_mm))}
                                    {metricRow("Sag Long (mm)", formatValue(performance?.film_sag_long_mm))}
                                </div>

                                <div style={panelStyle}>
                                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                                        Material
                                    </div>
                                    {metricRow("Selected", formatValue(material?.selected))}
                                    {metricRow("Name", formatValue(material?.name))}
                                    {metricRow("n", formatValue(material?.n))}
                                    {metricRow("Abbe", formatValue(material?.abbe))}
                                    {metricRow("Transmission %", formatValue(material?.transmission_pct))}
                                    <div style={{ paddingTop: 8, color: "#555", lineHeight: 1.5 }}>
                                        {material?.reason}
                                    </div>
                                </div>
                            </div>

                            <div style={panelStyle}>
                                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
                                    Validation
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                    {validation.map((item: any, index: number) => {
                                        const stateColor = item.passed
                                            ? "#1d7a34"
                                            : item.warning
                                            ? "#a15c00"
                                            : "#b42318";
                                        const stateBg = item.passed
                                            ? "#e7f6ea"
                                            : item.warning
                                            ? "#fff4e5"
                                            : "#fdecea";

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
                                                        {item.passed ? "PASS" : item.warning ? "WARN" : "FAIL"}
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
                            </div>

                            <div style={panelStyle}>
                                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
                                    Warnings
                                </div>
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
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        marginBottom: 12,
                                    }}
                                >
                                    <div style={{ fontSize: 18, fontWeight: 700 }}>Raw Response</div>
                                    <button
                                        onClick={() => setShowRaw((prev) => !prev)}
                                        style={{ padding: "6px 10px", fontSize: 13 }}
                                    >
                                        {showRaw ? "Hide" : "Show"}
                                    </button>
                                </div>
                                {showRaw && (
                                    <pre
                                        style={{
                                            width: "100%",
                                            minHeight: 260,
                                            margin: 0,
                                            padding: 12,
                                            overflow: "auto",
                                            textAlign: "left",
                                            backgroundColor: "#f5f5f5",
                                            border: "1px solid #ddd",
                                            borderRadius: 6,
                                            boxSizing: "border-box",
                                        }}
                                    >
                                        {rawResult}
                                    </pre>
                                )}
                            </div>
                        </>
                    ) : (
                        <div style={{ ...panelStyle, color: "#666" }}>
                            Run the diffuser calculation to see the engineering summary.
                        </div>
                    )}
                </div>
            </div>
        </Container>
    );
};
