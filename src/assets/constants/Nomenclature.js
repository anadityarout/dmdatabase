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
        "DIMMABLE - SPECIAL": "DIMMABLE - SPECIAL",
        "LOCAL SWITCH": "LOCAL SWITCH",
        "LOCAL DIMMING": "LOCAL DIMMING",
        "SWITCHED AT NORMAL DB": "SWITCHED AT NORMAL DB",
        "WIRELESS CONTROL(BLUETOOTH/WIFI/RF/others)": "WIRELESS CONTROL(BLUETOOTH/WIFI/RF/others)",
        "SWITCHED": "SWITCHED",
        "PHASE CUT DIMMING/MAINS DIMMIMG (MD)": "PHASE CUT DIMMING/MAINS DIMMIMG (MD)",
        "ANALOGUE DIMMING": "ANALOGUE DIMMING",
        "SPECIAL": "SPECIAL",
        "DMX CONTROL/SPECIAL": "DMX CONTROL/SPECIAL",
        "DIGITAL ADDRESSABLE LIGHTING INTERFACE": "DIGITAL ADDRESSABLE LIGHTING INTERFACE",
        "ETHERNET/WIRE SPECIFIED BY MANUFACTURER": "ETHERNET/WIRE SPECIFIED BY MANUFACTURER",
        "EMERGENCY CIRCUIT": "EMERGENCY CIRCUIT",
        "TIME BASED CIRCUIT": "TIME BASED CIRCUIT",

    },
    ElectricalClass: {
        "I": "I",
        "II": "II",
        "III": "III",
    },
    CCT: {
        "1800k": "1800k",
        "2200K": "2200K",
        "2700K": "2700K",
        "3000K": "3000K",
        "4000K": "4000K",
        "5000K": "5000K",
        "6000K": "6000K",
        "6500K": "6500K",
        "RGB" : "RGB",
        "RGBW" : "RGBW",
        "RGBAW" : "RGBAW",
        
    },
    Optics: {
            "DIFFUSED": "DIFFUSED",
            "NARROW BEAM (8°)": "NARROW BEAM (8°)",
            "NARROW BEAM (10°)": "NARROW BEAM (10°)",
            "NARROW BEAM (12°)": "NARROW BEAM (12°)",
            "NARROW BEAM (15°)": "NARROW BEAM (15°)",
            "NARROW BEAM (18°)": "NARROW BEAM (18°)",
        
    
            "MEDIUM BEAM (28°)": "MEDIUM BEAM (28°)",
            "MEDIUM BEAM (33°)": "MEDIUM BEAM (33°)",
    
        
            "WIDE BEAM (40°)": "WIDE BEAM (40°)",
            "WIDE BEAM (55°)": "WIDE BEAM (55°)",
            "WIDE BEAM (90°)": "WIDE BEAM (90°)",
        
            "WALLWASH OPTICS": "WALLWASH OPTICS",
            "GRAZING OPTICS ": "GRAZING OPTICS ",
            "ASYMMETRIC FORWARD THROW": "ASYMMETRIC FORWARD THROW",
            "ASYMMETRIC SIDE THROW":"ASYMMETRIC SIDE THROW",

    },
    MinCri: {
        "<80": "<80",
        "80": "80",
        "<90": "<90",
        "90": "90",
    },
    Color: {
        "GOLDEN": "GOLDEN",
        "WHITE": "WHITE",
        "BLACK": "BLACK",
        "GREY": "GREY",
        "RAL": "RAL",
        "TBD": "TBD",
        "DARK SPECULAR": "DARK SPECULAR",
        "MATT": "MATT",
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
        "IK 05" : "IK 05",
        "IK 07" : "IK 07",
        "IK 08" : "IK 08",
        "IK 09" : "IK 09",
        "IK 10": "IK 10",
        "N.A": "N.A",
        
    }
}