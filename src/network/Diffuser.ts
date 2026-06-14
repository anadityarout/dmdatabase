// @ts-nocheck

const BASE_URL = "https://mmvll0cqfh.execute-api.us-east-1.amazonaws.com/beta/diffuser";

export const DIFFUSER_PRESETS = {
    baselineIndoor: {
        label: "Baseline Indoor",
        payload: {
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
        }
    },
    estimatedUgr: {
        label: "No Lumens / Estimated UGR",
        payload: {
            project_name: "Estimated UGR Case",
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
        }
    },
    highAngle: {
        label: "High Angle",
        payload: {
            project_name: "High Angle Case",
            space: {
                mode: "indoor",
                ceiling_height_mm: 4200,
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
                length_mm: 900,
                width_mm: 1200,
                offset_x_mm: 0,
                offset_y_mm: 1400
            },
            targets: {
                uniformity_u0: 0.75,
                ugr_limit: 19
            }
        }
    },
    recessedAperture: {
        label: "Recessed Aperture",
        payload: {
            project_name: "Recessed Aperture Case",
            space: {
                mode: "indoor",
                ceiling_height_mm: 3200,
                workplane_height_mm: 800
            },
            luminaire: {
                aperture_shape: "rect",
                aperture_length_mm: 540,
                aperture_width_mm: 90,
                board_shape: "rect",
                board_length_mm: 500,
                board_width_mm: 50,
                csp_pitch_x_mm: 25,
                csp_pitch_y_mm: 25,
                csp_size_mm: 3.0,
                lumens_per_csp: 120,
                air_gap_mm: 10,
                recess_depth_mm: 35.0,
                film_thickness_mm: 1.5
            },
            zone: {
                surface: "floor",
                shape: "rect",
                length_mm: 700,
                width_mm: 700,
                offset_x_mm: 0,
                offset_y_mm: 700
            },
            targets: {
                uniformity_u0: 0.8,
                ugr_limit: 19
            }
        }
    },
    largeSpanSag: {
        label: "Large Span / Sag Warning",
        payload: {
            project_name: "Large Span Case",
            space: {
                mode: "indoor",
                ceiling_height_mm: 3000,
                workplane_height_mm: 800
            },
            luminaire: {
                aperture_shape: "rect",
                aperture_length_mm: 1220,
                aperture_width_mm: 110,
                board_shape: "rect",
                board_length_mm: 1200,
                board_width_mm: 80,
                csp_pitch_x_mm: 50,
                csp_pitch_y_mm: 40,
                csp_size_mm: 3.0,
                lumens_per_csp: 90,
                air_gap_mm: 15,
                recess_depth_mm: 0.0,
                film_thickness_mm: 1.0
            },
            zone: {
                surface: "floor",
                shape: "rect",
                length_mm: 1200,
                width_mm: 900,
                offset_x_mm: 0,
                offset_y_mm: 900
            },
            targets: {
                uniformity_u0: 0.75,
                ugr_limit: 22
            }
        }
    },
    outdoorCoc: {
        label: "Outdoor / COC",
        payload: {
            project_name: "Outdoor COC Case",
            space: {
                mode: "outdoor",
                ceiling_height_mm: 4500,
                workplane_height_mm: 0
            },
            luminaire: {
                aperture_shape: "rect",
                aperture_length_mm: 620,
                aperture_width_mm: 90,
                board_shape: "rect",
                board_length_mm: 600,
                board_width_mm: 60,
                csp_pitch_x_mm: 30,
                csp_pitch_y_mm: 30,
                csp_size_mm: 3.0,
                lumens_per_csp: 180,
                air_gap_mm: 14,
                recess_depth_mm: 0.0,
                film_thickness_mm: 1.5
            },
            zone: {
                surface: "floor",
                shape: "rect",
                length_mm: 1000,
                width_mm: 1200,
                offset_x_mm: 0,
                offset_y_mm: 1500
            },
            targets: {
                uniformity_u0: 0.7,
                ugr_limit: 22
            }
        }
    }
};

export const DEFAULT_DIFFUSER_PAYLOAD = DIFFUSER_PRESETS.baselineIndoor.payload;

export const DIFFUSER_PRESET_OPTIONS = Object.entries(DIFFUSER_PRESETS).map(([key, value]) => ({
    value: key,
    label: value.label,
}));

export const getDiffuserPresetPayload = (presetKey: string) => {
    return DIFFUSER_PRESETS[presetKey]?.payload ?? DEFAULT_DIFFUSER_PAYLOAD;
};

export const LEGACY_DEFAULT_DIFFUSER_PAYLOAD = {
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
