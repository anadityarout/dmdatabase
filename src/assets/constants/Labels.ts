import { Nomenclature } from "./Nomenclature";

export const pdfDesignParamsLeft = {
    "Mechanical": [
        "Shape",
        "Dimensions | Recessing Depth",
        "Mounting | Aiming",
        "Weight",
        "Trim Color | Reflector Color",
        "IP Rating | IK Rating"
    ],
    "Electrical": [
        "System Wattage",
        "Driver Type | Driver Tech",
        "Dimming Type",
        "I/O Voltage Range",
        "Electrical Class",
        "T Ambient | T Maximum",
        "Max THD | System Power Factor"
    ],
    "Optical": [
        "CCT | R9",
        "Optics | UGR",
        "Min CRI",
        "Life Expectancy",
        "System Lumen",
        "System Lumen/Watt",
        "MacAdam Eclipse"
    ]
}

export const formIds = ["Mechanical", "Electrical", "Optical", "Special Considerations", "Project Typified On", "Images", "Application Image", "Mounting Instructions"]
export const designParamsLeft = {
    "Mechanical": {
        "Shape": {
            inputType: "choice",
            values: Nomenclature.Shape
        },
        "Dimensions": "text",
        "Recessing Depth": "text",
        "Mounting": {
            inputType: "choice",
            values: Nomenclature.Mounting
        },
        "Aiming": {
            inputType: "choice",
            values: Nomenclature.Aiming
        },
        "Weight": "text",
        "Trim Color": {
            inputType: "choice",
            values: Nomenclature.Color
        },
        "Reflector Color": {
            inputType: "choice",
            values: Nomenclature.Color
        },
        "IP Rating": {
            inputType: "choice",
            values: Nomenclature.IpRating
        },
        "IK Rating": {
            inputType: "choice",
            values: Nomenclature.IkRating
        }
    },
    "Electrical": {
        "System Wattage": "text",
        "Driver Type": {
            inputType: "choice",
            values: Nomenclature.DriverType
        },
        "Driver Tech": {
            inputType: "choice",
            values: Nomenclature.DriverTech
        },
        "Dimming Type": {
            inputType: "choice",
            values: Nomenclature.DimmingType
        },
        "I/O Volage Range": "text",
        "Electrical Class": {
            inputType: "choice",
            values: Nomenclature.ElectricalClass
        },
        "T Ambient": "text",
        "T Maximum": "text",
        "Max THD": "text",
        "System Power Factor": "text"
    },
    "Optical": {
        "CCT": {
            inputType: "choice",
            values: Nomenclature.CCT
        },
        "R9": "text",
        "Optics": {
            inputType: "choice",
            values: Nomenclature.Optics
        },
        "UGR": "text",
        "Min CRI": {
            inputType: "choice",
            values: Nomenclature.MinCri
        },
        "Life Expectancy": "text",
        "System Lumen": "text",
        "System Lumen/Watt": "text",
        "MacAdam Eclipse": "text"
    },
    "Special Considerations": {
        "Notes": "text"
    }
}

export const designParamsRight = {
    "Project Typified On": [
        "Manufacturer",
        "Catalogue No.",
        "Accessories",
        "Equivalent Makes",
        "Customization"
    ]
}

export const designParamsLeftTitle = ["Design Intent", "For"];
export const designParamsRightTitle = ["Project", "Location", "Area"];
export const designParamsHeading = ["LIGHT FIXTURE DESIGN PARAMETERS"];
export const imagesLeft = ["APPLICATION IMAGE"];
export const imagesRight = ["MANUFACTURER MOUNTING INSTRUCTIONS"];

export const titleFixtureDetail = "DESIGN MATRIX FIXTURE DETAIL/APPLICATION IMAGE";
export const titleDesignParams = "LIGHT FIXTURE DESIGN PARAMETERS";
export const titleMountingInstructions = "MANUFACTURER MOUNTING INSTRUCTIONS";
