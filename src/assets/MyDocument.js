import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, PDFViewer, Font } from '@react-pdf/renderer';
import { Icons } from './constants/Icons';
import { Colors } from './constants/Colors';
import { designParamsLeftTitle, designParamsRight, designParamsRightTitle, imagesLeft, imagesRight, pdfDesignParamsLeft } from './constants/Labels';
import OpenSansBold from "./fonts/OpenSans-Bold.ttf";
import OpenSansRegular from "./fonts/OpenSans-Regular.ttf";
import { S3BaseUrl } from '../network/AwsUploader';

const SIZE = 300

// Create styles
const styles = StyleSheet.create({
    PDFViewer: {
        height: "100%",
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
    return (
        <View>
            <View style={{ flexDirection: "row" }}>
                <View style={{ width: "45%", flexDirection: "column", height: "100%" }}>
                    <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                    <View style={{ height: height, justifyContent: "center", gap: 2 }}>
                        <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                            <Text style={styles.titles}>{"Design Intent"}</Text>
                            <Text style={{ width: "45%", marginLeft: 12, fontSize: 9, verticalAlign: "sub" }} >{props.getValue(designParamsLeftTitle[0])}</Text>
                        </View>
                        <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                            <Text style={styles.titles}>For</Text>
                            <Text style={{ width: "45%", marginLeft: 12, fontSize: 9, verticalAlign: "sub" }} >{props.getValue(designParamsLeftTitle[1])}</Text>
                        </View>
                    </View>
                    <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />

                    <Text style={{ margin: 2, fontSize: 10, width: "100%", textAlign: "center" }}>LIGHT FIXTURE DESIGN PARAMETERS</Text>

                    {Object.keys(pdfDesignParamsLeft).map(item => {
                        const title = (
                            <View>
                                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                                <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: -1 }}>
                                    <Text style={styles.titles}>{item}</Text>
                                    <Text style={{ width: "45%", marginLeft: 12, fontWeight: "bold" }} />
                                </View>
                            </View>
                        );

                        return [title, pdfDesignParamsLeft[item].map(item => {
                            const items = item.split("|");
                            const values = items.map(finalItem => props.getValue(finalItem.trim()));

                            return (
                                <View style={{ padding: 0.5, margin: -0.5, flexDirection: "row", justifyContent: "flex-end", backgroundColor: props.getValue(item + "!!!highlighted") === 'on' ? Colors.Grey : undefined }}>
                                    <Text style={{ ...styles.subTitles, height: "100%", backgroundColor: props.getValue(item + "!!!highlighted") === 'on' ? Colors.Grey : undefined }}>{item}</Text>
                                    <Text style={{ verticalAlign: "sub", width: "45%", fontSize: 9, marginLeft: 12, height: "100%", backgroundColor: props.getValue(item + "!!!highlighted") === 'on' ? Colors.Grey : undefined }}>{values.join(" | ")}</Text>
                                </View>
                            )
                        })];
                    })}
                    <View>
                        <View style={{ width: "100%", height: 2, marginBottom: 2, backgroundColor: Colors.Grey }} />
                        <View style={{ margin: 0, padding: 0, flexDirection: "row", justifyContent: "flex-end" }}>
                            <Text style={{ ...styles.titles, height: "100%" }}>{"Special Considerations"}</Text>
                            <Text style={{ width: "45%", fontSize: 9, marginLeft: 12, marginTop: 2, height: "100%" }}>{props.getValue("Notes")}</Text>
                        </View>
                    </View>
                </View>
                <View style={{ width: 2, height: "100%", backgroundColor: Colors.Grey, marginHorizontal: 4 }} />
                <View style={{ width: "55%", height: "100%", flexDirection: "column" }}>
                    <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                    <View style={{ flexDirection: "row" }}>
                        <View style={{ justifyContent: "center", width: "70%", marginLeft: 8 }}>
                            <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
                                <Text style={{ ...styles.titles, width: "25%" }}>Project</Text>
                                <Text style={{ fontSize: 9, verticalAlign: "sub" }} >{props.project}</Text>
                            </View>
                            <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
                                <Text style={{ ...styles.titles, width: "25%" }}>Location</Text>
                                <Text style={{ fontSize: 9, verticalAlign: "sub" }} >{props.location}</Text>
                            </View>
                            <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
                                <Text style={{ ...styles.titles, width: "25%" }}>Area</Text>
                                <Text style={{ fontSize: 9, verticalAlign: "sub" }} >{props.area}</Text>
                            </View>
                        </View>
                        <View style={{ height: height, flexDirection: "row", justifyContent: 'flex-end', width: "30%" }}>
                            <View style={{ margin: -1, backgroundColor: Colors.Grey, flexDirection: "row", paddingHorizontal: 4, justifyContent: "flex-end" }}>
                                <Text style={{ backgroundColor: Colors.Grey, fontSize: 16, alignSelf: "center", width: "100%", textAlign: "center" }} >{props.getValue("Reference")}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                    <Text style={{ fontSize: 10, width: "100%", textAlign: "center", margin: 2 }}>{props.getValue("Fixture Name") ?? "Fixture name"}</Text>
                    <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                    <View style={{ width: "100%", flexDirection: "row" }}>
                        <View style={{ width: "50%", paddingRight: 4 }} >
                            {Object.keys(designParamsRight).map(item => {
                                const title = (<View>
                                    <View style={{ flexDirection: "row", justifyContent: "flex-end", margin: 4 }}>
                                        <Text style={{ ...styles.titles }}>{item}</Text>
                                        <Text style={{ width: "45%", marginLeft: 12, fontWeight: "bold" }} />
                                    </View>
                                </View>);

                                return [title, designParamsRight[item].map(item => {
                                    return (
                                        <View style={{ margin: 2, padding: 0, flexDirection: "row", justifyContent: "flex-end" }} >
                                            <Text style={{ ...styles.subTitles, height: "100%" }}>{item}</Text>
                                            <Text style={{ width: "45%", fontSize: 9, marginLeft: 12, height: "100%", verticalAlign: "sub" }}>{props.getValue(item)}</Text>
                                        </View>
                                    );
                                })]
                            })};
                        </View>
                        <View style={{ width: 2, height: 200, backgroundColor: Colors.Grey }} />
                        <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                            <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image1") == null ? Icons.test : S3BaseUrl + props.getValue("image1")} />
                        </View>
                    </View>
                    <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                    <View style={{ width: "100%", flexDirection: "row" }}>
                        <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                            <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image2") == null ? Icons.test : S3BaseUrl + props.getValue("image2")} />
                        </View>
                        <View style={{ width: 2, height: 200, backgroundColor: Colors.Grey }} />
                        <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                            <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image3") == null ? Icons.test : S3BaseUrl + props.getValue("image3")} />
                        </View>
                    </View>
                </View>
            </View>
            <View style={{ marginTop: 16, padding: 0, flexDirection: "row" }}>
                <view style={{ height: 10, width: 50, backgroundColor: Colors.Grey }} />
                <Text style={{ fontSize: 9, marginLeft: 8, height: "100%", }}>{"parameters highlighted thus must be fulfilled while quoting equivalents"}</Text>
            </View>
        </View>
    )
}

const ImagePage = (props) => {
    return (
        <View style={{ flexDirection: "row" }}>
            <View style={{ width: "45%", flexDirection: "column", height: "100%" }}>
                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                <View style={{ height: height + 6, justifyContent: "center", gap: 2 }}>
                    <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                        <Text style={{ ...styles.titles }}>Design Intent</Text>
                        <Text style={{ width: "45%", marginLeft: 12, fontSize: 9, verticalAlign: "sub" }} >{props.getValue(designParamsLeftTitle[0])}</Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                        <Text style={{ ...styles.titles }}>For</Text>
                        <Text style={{ width: "45%", marginLeft: 12, fontSize: 9, verticalAlign: "sub" }} >{props.getValue(designParamsLeftTitle[1])}</Text>
                    </View>
                </View>
                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />

                <Text style={{ margin: 3, fontSize: 10, width: "100%", textAlign: "center" }}>{imagesLeft[0]}</Text>
                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />

                <View style={{ width: "100%", height: "100%", justifyContent: "center", alignItems: "center" }} >
                    <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image4") == null ? Icons.test : S3BaseUrl + props.getValue("image4")} />
                </View>
            </View>
            <View style={{ width: 2, height: "100%", backgroundColor: Colors.Grey, marginHorizontal: 4 }} />
            <View style={{ width: "55%", height: "100%", flexDirection: "column" }}>
                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                <View style={{ flexDirection: "row" }}>
                    <View style={{ justifyContent: "center", width: "70%", marginLeft: 8 }}>
                        <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
                            <Text style={{ ...styles.titles, width: "25%" }}>Project</Text>
                            <Text style={{ fontSize: 9, verticalAlign: "sub" }} >{props.project}</Text>
                        </View>
                        <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
                            <Text style={{ ...styles.titles, width: "25%" }}>Location</Text>
                            <Text style={{ fontSize: 9, verticalAlign: "sub" }} >{props.location}</Text>
                        </View>
                        <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
                            <Text style={{ ...styles.titles, width: "25%" }}>Area</Text>
                            <Text style={{ fontSize: 9, verticalAlign: "sub" }} >{props.area}</Text>
                        </View>
                    </View>
                    <View style={{ height: height, flexDirection: "row", justifyContent: 'flex-end', width: "30%" }}>
                        <View style={{ margin: -1, backgroundColor: Colors.Grey, flexDirection: "row", paddingHorizontal: 4, justifyContent: "flex-end" }}>
                            <Text style={{ backgroundColor: Colors.Grey, fontSize: 16, alignSelf: "center", width: "100%", textAlign: "center" }} >{props.getValue("Reference")}</Text>
                        </View>
                    </View>
                </View>
                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />

                <Text style={{ margin: 2, fontSize: 10, width: "100%", textAlign: "center" }}>{imagesRight[0]}</Text>

                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                <View style={{ width: "100%", flexDirection: "row" }}>
                    <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                        <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image5") == null ? Icons.test : S3BaseUrl + props.getValue("image5")} />
                    </View>
                    <View style={{ width: 2, height: 200, backgroundColor: Colors.Grey }} />
                    <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                        <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image6") == null ? Icons.test : S3BaseUrl + props.getValue("image6")} />
                    </View>
                </View>
                <View style={{ width: "100%", height: 2, backgroundColor: Colors.Grey }} />
                <View style={{ width: "100%", flexDirection: "row" }}>
                    <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                        <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image7") == null ? Icons.test : S3BaseUrl + props.getValue("image7")} />
                    </View>
                    <View style={{ width: 2, height: 200, backgroundColor: Colors.Grey }} />
                    <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }} >
                        <Image style={{ maxHeight: "200", padding: 8 }} src={props.getValue("image8") == null ? Icons.test : S3BaseUrl + props.getValue("image8")} />
                    </View>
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

    return (
        <PDFViewer showToolbar={true} style={styles.PDFViewer}>
            <Document>
                <Page size="A4" orientation={"landscape"} style={styles.page}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>spec Sheet</Text>
                        <Text style={styles.subTitle}>{formatDate(props.getValue('date'))}</Text>
                    </View>
                    <View style={styles.orangeDivider} />
                    <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                        <Text style={{ fontSize: 20 }}>{`Project:`}</Text>
                        <Text style={{ width: "40%", fontSize: 20, marginLeft: 12 }}>{props.getValue("Project")}</Text>
                        <Text style={{ width: "45%", fontSize: 20, textAlign: "center" }}>{"dwg"}</Text>
                    </View>
                    <View style={styles.blackDivider} />
                    <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                        <Text style={{ fontSize: 20 }}>{`Area:`}</Text>
                        <Text style={{ width: "40%", fontSize: 20, marginLeft: 12 }}>{props.getValue("areas")?.keys.join("\n")}</Text>
                        <Text style={{ width: "45%", fontSize: 16, textAlign: "center" }}>{props.getValue("dwgRef")}</Text>
                    </View>
                </Page>
                {props.getValue("areas")?.keys.map(area => {
                    return props.getValue("areas").values[area].keys.map(reference => {
                        return (
                            <>
                                <Page size="A4" orientation={"landscape"} style={styles.page}>
                                    <DetailPage currentItem={props.currentItem} project={props.getValue("Project")} location={props.getValue("Location")} area={area} getValue={name => { return props.getValue("areas").values[area].values[reference][name] }} />
                                </Page>
                                <Page size="A4" orientation={"landscape"} style={styles.page}>
                                    <ImagePage currentItem={props.currentItem} project={props.getValue("Project")} location={props.getValue("Location")} area={area} getValue={name => { return props.getValue("areas").values[area].values[reference][name] }} />
                                </Page>
                            </>
                        );
                    })
                })}

            </Document>
        </PDFViewer >
    )
};

const formatDate = (dateString) => {
    const date = new Date(Date.parse(dateString))
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
};