export const Nomenclature = {
    Application: {
        D: "Down Light",
        U: "Up Light",
        F: "Floodlight",
        E: "Electroluminiscent / Backlight",
        S: "Steplight",
        C: "Cove Lighting",
        B: "Bollards",
        U: "Under Water",
        L: "Linear",
        Z: "Miscellaneous",
        N: "Non-Technical",
        A: "Area Lighting"
    },
    Mounting: {
        "Recessed": "R",
        "Surface mounted": "S",
        "Pole mounted": "P",
        "Stake": "U",
        "Spike mounted": "U",
        "Upright": "U",
        "Free standing on floor": "F",
        "Free standing on table": "F",
        "Integrated": "I",
        "Hanging": "H"
    },
    MountingLabels: {
        R: "Recessed",
        S: "Surface mounted",
        F: "Pole mounted",
        U: "Upright / Stake/ Spike",
        F: "Free standing on floor / table",
        I: "Integrated",
        H: "Hanging"
    },
    Aiming: {
        Fixed: {
            Diffused: 0,
            Wide: 1,
            Medium: 3,
            Narrow: 5,
            Asymmetric: 7,
            "Street Light": 8,
            "Decorative Brilliance": 9
        },
        Adjustable: {
            Wide: 2,
            Medium: 4,
            Narrow: 6
        }
    },
    AimingLabels: [
        'Fixed Diffused',
        'Fixed Wide',
        'Adjustable Wide',
        'Fixed Medium',
        'Adjustable Medium',
        'Fixed Narrow',
        'Adjustable Narrow',
        'Fixed Asymmetric',
        "Fixed Street Light",
        "Fixed Decorative Brilliance"
    ],
    Shape: {
        "SQUARE": "SQUARE",
        "CIRCULAR": "CIRCULAR",
        "RECTANGULAR": "RECTANGULAR",
        "LINEAR": "LINEAR",
        "CUSTOM": "CUSTOM"
    },
    DriverType: {
        "REMOTE DRIVER": "REMOTE DRIVER",
        "INTEGRAL DRIVER": "INTEGRAL DRIVER"
    },
    DriverTech: {
        "CONSTANT VOLTAGE": "CONSTANT VOLTAGE",
        "CONSTANT CURRENT": "CONSTANT CURRENT"
    },
    DimmingType: {
        "NON-DIMMABLE": "CONSTANT VOLTAGE",
        "DIMMABLE - PHASE CUT": "DIMMABLE - PHASE CUT",
        "DIMMABLE - 1 to 10V": "DIMMABLE - 1 to 10V",
        "DIMMABLE - DALI": "DIMMABLE - DALI",
        "DIMMABLE - DMX": "DIMMABLE - DMX",
        "DIMMABLE - SPECIAL": "DIMMABLE - SPECIAL"
    },
    ElectricalClass: {
        "I": "I",
        "II": "II",
        "III": "III",
    },
    CCT: {
        "2700K": "2700K",
        "3000K": "3000K",
        "4000K": "4000K",
        "5000K": "5000K",
        "6000K": "6000K",
    },
    Optics: {
        Narrow: {
            "NARROW BEAM (8°)": "NARROW BEAM (8°)",
            "NARROW BEAM (10°)": "NARROW BEAM (10°)",
            "NARROW BEAM (12°)": "NARROW BEAM (12°)",
            "NARROW BEAM (15°)": "NARROW BEAM (15°)",
            "NARROW BEAM (18°)": "NARROW BEAM (18°)",
        },
        Medium: {
            "MEDIUM BEAM (20°)": "MEDIUM BEAM (20°)",
            "MEDIUM BEAM (24°)": "MEDIUM BEAM (24°)",
        },
        Wide: {
            "WIDE BEAM (36°)": "WIDE BEAM (36°)",
            "WIDE BEAM (40°)": "WIDE BEAM (40°)",
            "WIDE BEAM (69°)": "WIDE BEAM (69°)",
            "WIDE BEAM (90°)": "WIDE BEAM (90°)",
            "WIDE BEAM (90°)": "WIDE BEAM (90°)",
        },
        Diffused: {
            "DIFFUSED": "DIFFUSED",
        },
        Wallwashed: {
            "WALLWASH": "WALLWASH",
        }
    },
    MinCri: {
        "<80": "<80",
        "80": "80",
        "<90": "<90",
        "90": "90",
    },
    Color: {
        "WHITE": "WHITE",
        "BLACK": "BLACK",
        "GREY": "GREY",
        "TBD": "TBD",
    },
    IpRating: {
        "20": "20",
        "44": "44",
        "54": "54",
        "55": "55",
        "65": "65",
        "67": "67",
        "68": "68",
    },
    IkRating: {
        "10": "10",
        "n.a.": "n.a."
    }
}