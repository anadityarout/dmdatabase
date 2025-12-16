// @ts-nocheck
import React, {useEffect} from 'react';
import {Document, Page, Text, View, StyleSheet, Image, PDFViewer, Font} from '@react-pdf/renderer';
import {Icons} from './constants/Icons';
import {Colors} from './constants/Colors';
import {
    designParamsLeftTitle,
    designParamsRight,
    designParamsRightTitle,
    imagesLeft,
    imagesRight,
    pdfDesignParamsLeft
} from './constants/Labels';
import OpenSansBold from "./fonts/OpenSans-Bold.ttf";
import OpenSansRegular from "./fonts/OpenSans-Regular.ttf";
import {S3BaseUrl} from '../network/AwsUploader';
import {Images} from "../assets/constants/Images"
import {getValueFromStorage, StorageKeys} from '../storage/StorageUtils';

const SIZE = 300

// Create styles
const styles = StyleSheet.create({
    PDFViewer: {
        height: "100%",
        width: "100%",
        backgroundColor: Colors.Orange
    },
    page: {
        padding: 32,
        height: SIZE * 1.414,
        width: SIZE
    },
    title: {
        fontSize: 24
    },
    titleContainer: {
        flexDirection: "column",
        justifyContent: "flex-end"
    },
    subTitle: {
        fontSize: 16
    },
    orangeDivider: {
        height: 2,
        width: "100%",
        backgroundColor: Colors.Orange,
        marginBottom: 128
    },
    blackDivider: {
        marginBottom: 2,
        marginTop: 4,
        height: 2,
        width: "100%",
        backgroundColor: "black",
    },
    titles: {
        fontSize: 10,
        fontWeight: 700,
        fontFamily: 'Open Sans',
    },
    subTitles: {
        fontSize: 9,
        fontWeight: 400,
        fontFamily: 'Open Sans',
        color: Colors.PdfSubtitles
    }
});

const height = 42;

const DetailPage = (props) => {
    const images = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));
    const getImage = (imageId) => {
        return images[props.area]?.[props.getValue("Reference")]?.[imageId] ?? Icons.test;
    };

    return (
        <View>
            <View style={{flexDirection: "row"}}>
                <View style={{width: "60%", flexDirection: "column", height: "100%"}}>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{height: height, justifyContent: "center", gap: 2}}>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={styles.titles}>{"Design Intent"}</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{props.getValue(designParamsLeftTitle[0])}</Text>
                        </View>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={styles.titles}>For</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{props.getValue(designParamsLeftTitle[1])}</Text>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>

                    <Text style={{margin: 2, fontSize: 10, width: "100%", textAlign: "center"}}>LIGHT FIXTURE DESIGN
                        PARAMETERS</Text>

                    {Object.keys(pdfDesignParamsLeft).map(item => {
                        const title = (
                            <View key={item}>
                                <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                                <View style={{flexDirection: "row", justifyContent: "flex-end", marginTop: -1}}>
                                    <Text style={styles.titles}>{item}</Text>
                                    <Text style={{width: "55%", marginLeft: 12, fontWeight: "bold"}}/>
                                </View>
                            </View>
                        );

                        return [title, pdfDesignParamsLeft[item].map(item => {
                            const items = item.split("|");
                            const values = items.map(finalItem => {
                                const value = props.getValue(finalItem.trim());
                                if (value) {
                                    return value + (item === "T Ambient | T Maximum" ? "°C" : "");
                                } else {
                                    return null;
                                }
                                ;
                            });

                            return (
                                <View key={item} style={{
                                    padding: 0.5,
                                    margin: -0.5,
                                    flexDirection: "row",
                                    justifyContent: "flex-end",
                                    backgroundColor: props.getValue(item + "-check") === true ? Colors.Grey : undefined
                                }}>
                                    <Text style={{
                                        ...styles.subTitles,
                                        height: "100%",
                                        backgroundColor: props.getValue(item + "-check") === true ? Colors.Grey : undefined
                                    }}>{item}</Text>
                                    <Text style={{
                                        verticalAlign: "sub",
                                        width: "55%",
                                        fontSize: 9,
                                        marginLeft: 12,
                                        height: "100%",
                                        backgroundColor: props.getValue(item + "-check") === true ? Colors.Grey : undefined
                                    }}>{values.join(" | ")}</Text>
                                </View>
                            )
                        })];
                    })}
                    <View>
                        <View style={{width: "100%", height: 2, marginBottom: 2, backgroundColor: Colors.Grey}}/>
                        <View style={{margin: 0, padding: 0, flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={{...styles.titles, height: "100%"}}>
                                {"Special Considerations/\nCustomization"}
                            </Text>
                            <Text style={{
                                width: "55%",
                                fontSize: 9,
                                marginLeft: 12,
                                marginTop: 2,
                                height: "100%"
                            }}>{props.getValue("Special Considerations")}</Text>
                        </View>
                    </View>
                </View>
                <View style={{width: 2, height: "100%", backgroundColor: Colors.Grey, marginHorizontal: 4}}/>
                <View style={{width: "55%", height: "100%", flexDirection: "column"}}>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{flexDirection: "row"}}>
                        <View style={{justifyContent: "center", width: "70%", marginLeft: 8}}>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Project</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>{props.project}</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Location</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>{props.location}</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Area</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>{props.area}</Text>
                            </View>
                        </View>
                        <View style={{height: height, flexDirection: "row", justifyContent: 'flex-end', width: "30%"}}>
                            <View style={{
                                margin: -1,
                                backgroundColor: Colors.Grey,
                                flexDirection: "row",
                                paddingHorizontal: 4,
                                justifyContent: "flex-end"
                            }}>
                                <Text style={{
                                    backgroundColor: Colors.Grey,
                                    fontSize: 16,
                                    alignSelf: "center",
                                    width: "100%",
                                    textAlign: "center"
                                }}>{props.getValue("Reference")}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <Text style={{
                        fontSize: 10,
                        width: "100%",
                        textAlign: "center",
                        margin: 2
                    }}>{props.getValue("Fixture Name") ?? "Fixture name"}</Text>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{width: "100%", flexDirection: "row"}}>
                        <View style={{width: "50%", paddingRight: 4}}>
                            {Object.keys(designParamsRight).map(item => {
                                const title = (<View key={item}>
                                    <View style={{flexDirection: "row", justifyContent: "flex-end", margin: 4}}>
                                        <Text style={{...styles.titles}}>{item}</Text>
                                        <Text style={{width: "45%", marginLeft: 12, fontWeight: "bold"}}/>
                                    </View>
                                </View>);

                                return [title, designParamsRight[item].map((it, i) => {
                                    return (
                                        <View key={i} style={{
                                            margin: 2,
                                            padding: 0,
                                            flexDirection: "row",
                                            justifyContent: "flex-end"
                                        }}>
                                            <Text style={{...styles.subTitles, height: "100%"}}>{it}</Text>
                                            <Text style={{
                                                width: "45%",
                                                fontSize: 9,
                                                marginLeft: 12,
                                                height: "100%",
                                                verticalAlign: "sub"
                                            }}>{props.getValue(it)}</Text>
                                        </View>
                                    );
                                })]
                            })}
                        </View>
                        <View style={{width: 2, height: 200, backgroundColor: Colors.Grey}}/>
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image style={{maxHeight: 200, padding: 8}}
                                   src={props.getValue("image1") == null ? getImage("image1") : S3BaseUrl + props.getValue("image1")}/>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{width: "100%", flexDirection: "row"}}>
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image style={{maxHeight: 200, padding: 8}}
                                   src={props.getValue("image2") == null ? getImage("image2") : S3BaseUrl + props.getValue("image2")}/>
                        </View>
                        <View style={{width: 2, height: 200, backgroundColor: Colors.Grey}}/>
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image style={{maxHeight: 200, padding: 8}}
                                   src={props.getValue("image3") == null ? getImage("image3") : S3BaseUrl + props.getValue("image3")}/>
                        </View>
                        <View style={{width: 2, height: 200, backgroundColor: Colors.Grey}}/>
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image style={{maxHeight: 200, padding: 8}}
                                   src={props.getValue("image4") == null ? getImage("image4") : S3BaseUrl + props.getValue("image4")}/>
                        </View>
                    </View>
                </View>
            </View>
            <View style={{marginTop: 16, padding: 0, flexDirection: "row", display: "flex", width: "100%"}}>
                <View
                    style={{
                        height: 10,
                        width: 50,      // your bar width
                        backgroundColor: Colors.Grey,
                        marginLeft: 120,  // 👈 this creates the left margin
                    }}
                />

                <Text style={{
                    fontSize: 7,
                    marginLeft: 10
                }}>{"parameters highlighted thus must be fulfilled while quoting equivalents"}</Text>
                <View style={{flex: 1, justifyContent: "flex-end", marginRight: "2px"}}>
                    <Text style={{fontSize: 9, textAlign: "right"}}>
                        {(() => {
                            const dateObj = new Date(props.projectDate || new Date());
                            const dd = String(dateObj.getDate()).padStart(2, "0");
                            const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
                            const yy = String(dateObj.getFullYear()).slice(-2);
                            const revision = props.revision || "";
                            const projectInitial = props.project
                                ? props.project
                                    .split(/\s|,/)                // split by space or comma
                                    .filter(Boolean)               // remove empty strings
                                    .map(word => word.charAt(0))   // take first letter of each word
                                    .join("")
                                    .toUpperCase()
                                : "-";

                            const cleanArea = (props.area || "")
                                .split("(")[0]
                                .trim()
                                .toLowerCase();

                            const areaShort = cleanArea ? cleanArea.slice(0, 3).toUpperCase() : "---";

                            const areaCode = (() => {
                                if (cleanArea === "interior") return "106";
                                if (cleanArea === "cover") return "0";
                                if (cleanArea === "facade") return "206";
                                if (cleanArea === "landscape") return "306";
                                if (cleanArea === "combined") return "406";
                                if (cleanArea === "ext") return "5";
                                return "-";
                            })();

                            const stage = props.stage || props.getValue("stage") || "S1";

                            return `${yy}${mm}${dd}${revision}${projectInitial}_${areaShort}_${stage}_${areaCode}`;
                        })()}
                    </Text>
                </View>

                <View>
                    <Text style={{
                        fontSize: 7,
                        textAlign: "right",
                        marginBottom: "4px"
                    }}>{`Page ${props.pageNumber}/${props.totalPages}`}</Text>
                    <Image style={{ width: 26, height: 26 }} src={Images.dmSmall} source={Images.dmSmall} />
                </View>
            </View>
        </View>
    )
}
const ImagePage = (props) => {
    const images = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));
    const getImage = (imageId) => {
        return images[props.area]?.[props.getValue("Reference")]?.[imageId] ?? Icons.test;
    };

    return (
        <View>
            <View style={{flexDirection: "row"}}>
                <View style={{width: "60%", flexDirection: "column", height: "100%"}}>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{height: height + 6, justifyContent: "center", gap: 2}}>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={{...styles.titles}}>Design Intent</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{props.getValue(designParamsLeftTitle[0])}</Text>
                        </View>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={{...styles.titles}}>For</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{props.getValue(designParamsLeftTitle[1])}</Text>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>

                    <Text style={{margin: 3, fontSize: 10, width: "100%", textAlign: "center"}}>{imagesLeft[0]}</Text>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>

                    <View style={{width: "100%", justifyContent: "center", alignItems: "center", flex: 1}}>
                        <Image style={{maxHeight: 200, padding: 8}}
                               src={props.getValue("image5") == null ? getImage("image5") : S3BaseUrl + props.getValue("image5")}/>
                    </View>
                </View>
                <View style={{width: 2, backgroundColor: Colors.Grey, marginHorizontal: 4}}/>
                <View style={{width: "55%", flexDirection: "column"}}>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{flexDirection: "row"}}>
                        <View style={{justifyContent: "center", width: "70%", marginLeft: 8}}>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Project</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>{props.project}</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Location</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>{props.location}</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Area</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>{props.area}</Text>
                            </View>
                        </View>
                        <View style={{height: height, flexDirection: "row", justifyContent: 'flex-end', width: "30%"}}>
                            <View style={{
                                margin: -1,
                                backgroundColor: Colors.Grey,
                                flexDirection: "row",
                                paddingHorizontal: 4,
                                justifyContent: "flex-end"
                            }}>
                                <Text style={{
                                    backgroundColor: Colors.Grey,
                                    fontSize: 16,
                                    alignSelf: "center",
                                    width: "100%",
                                    textAlign: "center"
                                }}>{props.getValue("Reference")}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>

                    <Text style={{margin: 2, fontSize: 10, width: "100%", textAlign: "center"}}>{imagesRight[0]}</Text>

                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{width: "100%", flexDirection: "row"}}>
                        <View style={{width: "100%", justifyContent: "center", alignItems: "center", flex: 1}}>
                            <Image style={{maxHeight: 200, padding: 8}}
                                   src={props.getValue("image6") == null ? getImage("image6") : S3BaseUrl + props.getValue("image6")}/>
                        </View>

                    </View>
                </View>
            </View>
            <View style={{marginTop: 220, padding: 0, flexDirection: "row", display: "flex", width: "100%"}}>
                <View style={{flex: 1, justifyContent: "flex-end", marginRight: "2px"}}>
                    <Text style={{fontSize: 9, textAlign: "right"}}>
                        {(() => {
                            const dateObj = new Date(props.projectDate || new Date());
                            const dd = String(dateObj.getDate()).padStart(2, "0");
                            const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
                            const yy = String(dateObj.getFullYear()).slice(-2);
                            const revision = props.revision || "";
                            const projectInitial = props.project
                                ? props.project
                                    .split(/\s|,/)                // split by space or comma
                                    .filter(Boolean)               // remove empty strings
                                    .map(word => word.charAt(0))   // take first letter of each word
                                    .join("")
                                    .toUpperCase()
                                : "-";

                            const cleanArea = (props.area || "")
                                .split("(")[0]
                                .trim()
                                .toLowerCase();

                            const areaShort = cleanArea ? cleanArea.slice(0, 3).toUpperCase() : "---";

                            const areaCode = (() => {
                                if (cleanArea === "interior") return "106";
                                if (cleanArea === "cover") return "0";
                                if (cleanArea === "facade") return "206";
                                if (cleanArea === "landscape") return "306";
                                if (cleanArea === "combined") return "406";
                                if (cleanArea === "ext") return "5";
                                return "-";
                            })();

                            const stage = props.stage || props.getValue("stage") || "S1";

                            return `${yy}${mm}${dd}${revision}${projectInitial}_${areaShort}_${stage}_${areaCode}`;
                        })()}
                    </Text>
                </View>
                <View>
                    <Text style={{
                        fontSize: 7,
                        textAlign: "right",
                        marginBottom: "4px"
                    }}>{`Page ${props.pageNumber}/${props.totalPages}`}</Text>
                    <Image style={{ width: 26, height: 26 }} src={Images.dmSmall} source={Images.dmSmall} />
                </View>
            </View>
        </View>
    );
}

// Create Document Component
export const MyDocument = (props) => {
    Font.register({
        family: "Open Sans",
        fonts: [
            {
                src: OpenSansRegular,
                fontWeight: 400,
            },
            {
                src: OpenSansBold,
                fontWeight: 700,
            }
        ]
    });

    var fixtureCount = 0;
    (props.getValue("areas")?.keys ?? []).forEach(areaName => {
        fixtureCount += props.getValue("areas").values[areaName].fixtures.keys.length;
    })

    return (
        <PDFViewer showToolbar={true} style={styles.PDFViewer}>
            <Document>
                <Page
                    size="A4"
                    orientation="landscape"
                    style={styles.page}
                    stage={props.getValue("stage")}
                >

                    {/* Top Section (keep project name as before) */}
                    <View style={{display: "flex", flexDirection: "row"}}>
                        <View style={[styles.titleContainer]}>
                            <Text style={styles.title}>SPEC</Text>
                            <Text style={styles.subTitle}>{formatDate(props.getValue('projectDate'))}</Text>
                        </View>
                        <View style={{flex: 1}}/>
                        <Image style={{ height: 42 }} src={Images.dmBig} />
                    </View>

                    <View style={styles.orangeDivider}/>

                    <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                        <Text style={{fontSize: 14}}>{`Project :`}</Text>
                        <Text style={{width: "40%", fontSize: 14, marginLeft: 5}}>{props.getValue("projectName")}</Text>
                        <Text style={{width: "45%", fontSize: 20, textAlign: "center"}}>{"dwg"}</Text>
                    </View>

                    <View style={styles.blackDivider}/>

                    <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                        <Text style={{fontSize: 20}}>{`Area:`}</Text>
                        <Text style={{width: "40%", fontSize: 20, marginLeft: 12}}>
                            {props.getValue("areas")?.keys.join("\n")}
                        </Text>
                        <Text style={{width: "45%", fontSize: 16, textAlign: "center"}}>
                            {props.getValue("dwgRef")
                                ?.split(" ")
                                .map((part, index) => (
                                    <Text key={index}>
                                        {part}
                                        {"\n"}
                                    </Text>
                                ))}
                        </Text>
                    </View>

                    {/* 👉 Revision EXACTLY BELOW Area */}
                    <View style={{marginTop: 4, marginLeft: 120}}>
                        <Text style={{fontSize: 16}}>
                            {props.getValue("revision")
                                ? `(Revision ${props.getValue("revision")})`
                                : "(Revision -)"}
                        </Text>
                    </View>


                    {/* ✅ Bottom Centered Project Code (Formatted Automatically) */}
                    <View
                        style={{
                            position: "absolute",
                            bottom: 20,
                            width: "100%",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Text style={{fontSize: 10, fontWeight: "bold", textAlign: "center"}}>
                            {(() => {
                                const dateObj = new Date(props.getValue("projectDate") || new Date());
                                const dd = String(dateObj.getDate()).padStart(2, "0");
                                const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
                                const yy = String(dateObj.getFullYear()).slice(-2);
                                const revision = props.getValue("revision") || "";
                                const projectInitial = props.getValue("projectName")
                                    ? props.getValue("projectName")
                                        .split(/\s|,/)              // split by spaces or commas
                                        .filter(Boolean)            // remove empty strings
                                        .map(word => word.charAt(0))// first letter of each word
                                        .join("")
                                        .toUpperCase()
                                    : "-";

                                // CLEAN MAIN AREA NAME (removes text inside parentheses)
                                const cleanArea = (props.getValue("areas")?.keys?.[0] || "")
                                    .split("(")[0]        // take text before "("
                                    .trim()
                                    .toLowerCase();

                                // Area Short (LAN, FAC, INT...)
                                const areaShort = cleanArea ? cleanArea.slice(0, 3).toUpperCase() : "---";

                                // Area NUMBER code mapping
                                const areaCode = (() => {
                                    if (cleanArea === "interior") return "106";
                                    if (cleanArea === "cover") return "0";
                                    if (cleanArea === "facade") return "206";
                                    if (cleanArea === "landscape") return "306";
                                    if (cleanArea === "combined") return "406";
                                    if (cleanArea === "ext") return "5";
                                    return "-";
                                })();

                                const stage = props.stage || props.getValue("stage") || "S1";

                                return `${yy}${mm}${dd}${revision}${projectInitial}_${areaShort}_${stage}_${areaCode}`;
                            })()}
                        </Text>
                    </View>

                    <View style={{position: "absolute", bottom: 20, right: 20, alignItems: "flex-end"}}>
                        <Text style={{fontSize: 12, textAlign: "right"}}>3rd Floor Bhanot Apartment</Text>
                        <Text style={{fontSize: 12, textAlign: "right"}}>4, Local Shopping Center</Text>
                        <Text style={{fontSize: 12, textAlign: "right"}}>Pushpa Vihar, New Delhi 62</Text>
                        <Text style={{fontSize: 12, textAlign: "right"}}>Ph: +91-11-41827115</Text>
                    </View>


                </Page>

                {/* Detail Pages */}
                {props.getValue("areas")?.keys.map((area, areaIndex) => {
                    return props.getValue("areas").values[area]?.fixtures.keys != null &&
                        props.getValue("areas").values[area].fixtures.keys.map((reference, referenceIndex) => {
                            return (
                                <React.Fragment key={`${area}-${reference}`}>
                                    <Page
                                        size="A4"
                                        orientation="landscape"
                                        style={styles.page}
                                        stage={props.getValue("stage")}
                                    >

                                        <DetailPage
                                            project={props.getValue("projectName")}
                                            location={props.getValue("location")}
                                            area={area}
                                            pageNumber={(areaIndex + referenceIndex) * 2 + 1}
                                            totalPages={fixtureCount * 2}
                                            dwg={props.getValue("dwgRef")}
                                            revision={props.getValue("revision")}
                                            stage={props.getValue("stage")}
                                            getValue={name => props.getValue("areas").values[area].fixtures.values[reference][name]}
                                        />
                                    </Page>

                                    <Page
                                        size="A4"
                                        orientation="landscape"
                                        style={styles.page}
                                        stage={props.getValue("stage")}
                                    >

                                        <ImagePage
                                            project={props.getValue("projectName")}
                                            location={props.getValue("location")}
                                            pageNumber={(areaIndex + referenceIndex) * 2 + 2}
                                            totalPages={fixtureCount * 2}
                                            dwg={props.getValue("dwgRef")}
                                            area={area}
                                            revision={props.getValue("revision")}
                                            stage={props.getValue("stage")}
                                            getValue={name => props.getValue("areas").values[area].fixtures.values[reference][name]}
                                        />
                                    </Page>
                                </React.Fragment>
                            );
                        });
                })}

            </Document>
        </PDFViewer>


    )
};

const formatDate = (dateString) => {
    if (!dateString) return ""; // or "—"
    const ms = Date.parse(dateString);
    if (Number.isNaN(ms)) return ""; // or "—"

    const date = new Date(ms);
    date.setHours(date.getHours() + 8);

    return date.toLocaleDateString("en-US", {year: "numeric", month: "long", day: "numeric"});
};