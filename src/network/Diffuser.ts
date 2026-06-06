// @ts-nocheck

const BASE_URL = "https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/diffuser";

export const DEFAULT_DIFFUSER_PAYLOAD = {
    project_name: "Lambda Test Project",
    space: {
        mode: "indoor",
        ceiling_height_mm: 3000,
        workplane_height_mm: 800
    },
    luminaire: {
        aperture_shape: "rect",
        aperture_length_mm: 520,
        aperture_width_mm: 70,
        board_shape: "rect",
        board_length_mm: 500,
        board_width_mm: 50,
        csp_pitch_x_mm: 25,
        csp_pitch_y_mm: 25,
        csp_size_mm: 3.0,
        lumens_per_csp: 150,
        air_gap_mm: 12,
        recess_depth_mm: 0.0,
        film_thickness_mm: 1.5
    },
    zone: {
        surface: "floor",
        shape: "rect",
        length_mm: 500,
        width_mm: 600,
        offset_x_mm: 0,
        offset_y_mm: 600
    },
    targets: {
        uniformity_u0: 0.8,
        ugr_limit: 19
    }
};

export const calculateDiffuser = async (payload: unknown) => {
    const response = await fetch(BASE_URL, {
        method: "POST",
        mode: "cors",
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let parsedBody: unknown = responseText;

    try {
        parsedBody = responseText.length > 0 ? JSON.parse(responseText) : null;
    } catch (error) {
        parsedBody = responseText;
    }

    if (!response.ok) {
        throw new Error(
            typeof parsedBody === "string"
                ? parsedBody
                : JSON.stringify(parsedBody, null, 2)
        );
    }

    return parsedBody;
};
