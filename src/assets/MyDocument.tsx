// @ts-nocheck
import React from 'react';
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
        marginBottom: 100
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

    // Get imageLayout from fixture data
    const imageLayout = props.getValue("imageLayout") || "A";

    return (
        <View>
            {/* Debug indicator showing which layout is being used */}
            <View style={{ 
                position: 'absolute', 
                top: 5, 
                right: 5, 
                backgroundColor: 'white', 
                padding: 3, 
                border: '1px solid #999',
                zIndex: 1000 
            }}>
                <Text style={{ fontSize: 8, fontWeight: 'bold', color: 'blue' }}>
                    Layout: {imageLayout}
                </Text>
            </View>
            
            <View style={{flexDirection: "row"}}>
                {/* Left Panel - Design Parameters */}
                <View style={{width: "60%", flexDirection: "column", height: "100%"}}>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    <View style={{height: height, justifyContent: "center", gap: 15}}>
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
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                    {/* DOUBLE GREY DIVIDER */}

                    <Text
  style={{
    marginTop: 4,
    fontSize: 10,
    width: "100%",
    textAlign: "center",
    fontFamily: "Open Sans",
    fontWeight: 700,
  }}
>
  {props.getValue("LIGHT FIXTURE DESIGN PARAMETERS TITLE") ||
    "LIGHT FIXTURE DESIGN PARAMETERS"}
</Text>


                    {Object.keys(pdfDesignParamsLeft).map(item => {
                        const title = (
                            <View key={item}>
                                <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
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
    <View style={{width: "100%", height: 1, marginBottom: 2, backgroundColor: Colors.Grey}}/>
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
        }}>{props.getValue("Special Considerations")}</Text>  {/* ✅ FIXED - removed the dot */}
    </View>
</View>
                </View>

                {/* Vertical Divider */}
                <View style={{width: 1, height: "100%", backgroundColor: Colors.Grey, marginHorizontal: 4}}/>

                {/* Right Panel - Images and Fixture Info */}
                <View style={{width: "55%", height: "100%", flexDirection: "column"}}>
                    <View style={{width: "100%", height: 2, backgroundColor: Colors.Grey}}/>
                    
                    {/* Fixture Info */}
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
                    
                    <View style={{ width: "100%", height: 1, backgroundColor: Colors.Grey }} />
                    <View style={{ height: 4 }} /> {/* spacer */}
                    
                    <Text style={{
                        fontSize: 10,
                        width: "100%",
                        textAlign: "center",
                        margin: 2
                    }}>{props.getValue("Fixture Name") ?? "Fixture name"}</Text>
                    
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    
                    {/* DYNAMIC IMAGE LAYOUT BASED ON SELECTION */}
                    {imageLayout === "A" ? renderLayoutA(props, getImage) : renderLayoutB(props, getImage)}
                </View>
            </View>
            
            {/* Footer */}
            <View style={{marginTop: 16, padding: 0, flexDirection: "row", display: "flex", width: "100%"}}>
                <View
                    style={{
                        height: 10,
                        width: 50,
                        backgroundColor: Colors.Grey,
                        marginLeft: 120,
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
                                    .split(/\s|,/)
                                    .filter(Boolean)
                                    .map(word => word.charAt(0))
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

// Helper function to check if image exists
const hasImage = (props, getImage, imageId) => {
    const s3Image = props.getValue(imageId);
    const localImage = getImage(imageId);
    
    // Check if image exists in S3 OR local storage
    return (s3Image != null && s3Image !== "") || 
           (localImage != null && localImage !== Icons.test);
};

// Helper function for Layout A - WITH BOX RESTORED
const renderLayoutA = (props, getImage) => {
    const hasImage1 = hasImage(props, getImage, "image1");
    const hasImage2 = hasImage(props, getImage, "image2");
    const hasImage3 = hasImage(props, getImage, "image3");
    const hasImage4 = hasImage(props, getImage, "image4");

    // Get the values for Project Typified On fields
    const manufacturer = props.getValue("Manufacturer");
    const catalogueNo = props.getValue("Catalogue No.");
    const accessories = props.getValue("Accessories");
    const equivalentMakes = props.getValue("Equivalent Makes");

    return (
        <>
            {/* Top Row: Project Typified On Box + Image 1 (if exists) */}
            <View style={{width: "100%", flexDirection: "row", marginBottom: hasImage1 ? 8 : 0}}>
                {/* Project Typified On Section WITH BOX */}
                <View style={[
                    hasImage1 ? {width: "50%", paddingRight: 8} : {width: "100%", paddingRight: 8},
                    {border: '1px solid #ccc', borderRadius: 4, padding: 8, backgroundColor: '#f9f9f9'}
                ]}>
                    <View style={{marginBottom: 8}}>
                        <Text style={{...styles.titles, textAlign: "center", width: "100%"}}>Project Typified On</Text>
                    </View>
                    
                    {/* Manufacturer */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Manufacturer</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{manufacturer || ""}</Text>
                    </View>
                    
                    {/* Catalogue No. */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Catalogue No.</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{catalogueNo || ""}</Text>
                    </View>
                    
                    {/* Accessories */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Accessories</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{accessories || ""}</Text>
                    </View>
                    
                    {/* Equivalent Makes */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Equivalent Makes</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{equivalentMakes || ""}</Text>
                    </View>
                </View>
                
                {hasImage1 && (
                    <>
                        <View style={{width: 1, height: 180, backgroundColor: Colors.Grey, marginHorizontal: 8}}/>
                        
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                   src={props.getValue("image1") == null ? getImage("image1") : S3BaseUrl + props.getValue("image1")}/>
                        </View>
                    </>
                )}
            </View>
            
            {/* Horizontal divider between Project Typified On and bottom images */}
            {hasImage1 && (hasImage2 || hasImage3 || hasImage4) && (
                <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey, marginVertical: 8}}/>
            )}
            
            {/* Bottom Row: Images 2, 3, 4 (only show if they exist) */}
            {(hasImage2 || hasImage3 || hasImage4) && (
                <View style={{width: "100%", flexDirection: "row", marginTop: 8}}>
                    {hasImage2 && (
                        <>
                            {hasImage2 && hasImage3 && hasImage4 ? (
                                <View style={{width: "33.33%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image2") == null ? getImage("image2") : S3BaseUrl + props.getValue("image2")}/>
                                </View>
                            ) : hasImage2 && !hasImage3 && !hasImage4 ? (
                                <View style={{width: "100%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image2") == null ? getImage("image2") : S3BaseUrl + props.getValue("image2")}/>
                                </View>
                            ) : (
                                <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image2") == null ? getImage("image2") : S3BaseUrl + props.getValue("image2")}/>
                                </View>
                            )}
                        </>
                    )}
                    
                    {hasImage2 && hasImage3 && <View style={{width: 1, height: 200, backgroundColor: Colors.Grey}}/>}
                    
                    {hasImage3 && (
                        <>
                            {hasImage2 && hasImage3 && hasImage4 ? (
                                <View style={{width: "33.33%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image3") == null ? getImage("image3") : S3BaseUrl + props.getValue("image3")}/>
                                </View>
                            ) : !hasImage2 && hasImage3 && !hasImage4 ? (
                                <View style={{width: "100%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image3") == null ? getImage("image3") : S3BaseUrl + props.getValue("image3")}/>
                                </View>
                            ) : (
                                <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image3") == null ? getImage("image3") : S3BaseUrl + props.getValue("image3")}/>
                                </View>
                            )}
                        </>
                    )}
                    
                    {((hasImage2 || hasImage3) && hasImage4) && <View style={{width: 1, height: 200, backgroundColor: Colors.Grey}}/>}
                    
                    {hasImage4 && (
                        <>
                            {hasImage2 && hasImage3 && hasImage4 ? (
                                <View style={{width: "33.33%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image4") == null ? getImage("image4") : S3BaseUrl + props.getValue("image4")}/>
                                </View>
                            ) : (!hasImage2 && !hasImage3 && hasImage4) ? (
                                <View style={{width: "100%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image4") == null ? getImage("image4") : S3BaseUrl + props.getValue("image4")}/>
                                </View>
                            ) : (
                                <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                                    <Image style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                           src={props.getValue("image4") == null ? getImage("image4") : S3BaseUrl + props.getValue("image4")}/>
                                </View>
                            )}
                        </>
                    )}
                </View>
            )}
        </>
    );
};

// Helper function for Layout B - WITH BOX RESTORED
const renderLayoutB = (props, getImage) => {
    const hasImage7 = hasImage(props, getImage, "image7");
    const hasImage8 = hasImage(props, getImage, "image8");
    const hasImage9 = hasImage(props, getImage, "image9");

    // Get the values for Project Typified On fields
    const manufacturer = props.getValue("Manufacturer");
    const catalogueNo = props.getValue("Catalogue No.");
    const accessories = props.getValue("Accessories");
    const equivalentMakes = props.getValue("Equivalent Makes");

    return (
        <>
            {/* Top Row: Project Typified On Box + Image 7 (if exists) */}
            <View style={{width: "100%", flexDirection: "row", marginBottom: hasImage7 ? 8 : 0}}>
                {/* Left side: Project Typified On WITH BOX */}
                <View style={[
                    hasImage7 ? {width: "50%", paddingRight: 8} : {width: "100%", paddingRight: 8},
                    {border: '1px solid #ccc', borderRadius: 4, padding: 8, backgroundColor: '#f9f9f9'}
                ]}>
                    <View style={{marginBottom: 8}}>
                        <Text style={{...styles.titles, textAlign: "center", width: "100%"}}>Project Typified On</Text>
                    </View>
                    
                    {/* Manufacturer */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Manufacturer</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{manufacturer || ""}</Text>
                    </View>
                    
                    {/* Catalogue No. */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Catalogue No.</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{catalogueNo || ""}</Text>
                    </View>
                    
                    {/* Accessories */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Accessories</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{accessories || ""}</Text>
                    </View>
                    
                    {/* Equivalent Makes */}
                    <View style={{flexDirection: "row", marginBottom: 6}}>
                        <Text style={{...styles.subTitles, width: "35%"}}>Equivalent Makes</Text>
                        <Text style={{
                            width: "65%",
                            fontSize: 9,
                            marginLeft: 8,
                            verticalAlign: "sub"
                        }}>{equivalentMakes || ""}</Text>
                    </View>
                </View>
                
                {hasImage7 && (
                    <>
                        <View style={{width: 1, height: 180, backgroundColor: Colors.Grey, marginHorizontal: 8}}/>
                        
                        {/* Right side: Image 7 */}
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image 
                                style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                src={props.getValue("image7") == null ? getImage("image7") : S3BaseUrl + props.getValue("image7")}
                            />
                        </View>
                    </>
                )}
            </View>
            
            {/* Horizontal divider between Project Typified On and bottom images */}
            {hasImage7 && (hasImage8 || hasImage9) && (
                <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey, marginVertical: 8}}/>
            )}
            
            {/* Bottom Row: Images 8 and 9 (only show if they exist) */}
            {(hasImage8 || hasImage9) && (
                <View style={{width: "100%", flexDirection: "row", marginTop: 8}}>
                    {/* Image 8 */}
                    {hasImage8 && (
                        <>
                            {hasImage8 && hasImage9 ? (
                                <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                                    <Image 
                                        style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                        src={props.getValue("image8") == null ? getImage("image8") : S3BaseUrl + props.getValue("image8")}
                                    />
                                </View>
                            ) : (
                                <View style={{width: "100%", justifyContent: "center", alignItems: "center"}}>
                                    <Image 
                                        style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                        src={props.getValue("image8") == null ? getImage("image8") : S3BaseUrl + props.getValue("image8")}
                                    />
                                </View>
                            )}
                        </>
                    )}
                    
                    {hasImage8 && hasImage9 && <View style={{width: 1, height: 200, backgroundColor: Colors.Grey}}/>}
                    
                    {/* Image 9 */}
                    {hasImage9 && (
                        <>
                            {hasImage8 && hasImage9 ? (
                                <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                                    <Image 
                                        style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                        src={props.getValue("image9") == null ? getImage("image9") : S3BaseUrl + props.getValue("image9")}
                                    />
                                </View>
                            ) : (
                                <View style={{width: "100%", justifyContent: "center", alignItems: "center"}}>
                                    <Image 
                                        style={{maxHeight: 200, maxWidth: "90%", padding: 8}}
                                        src={props.getValue("image9") == null ? getImage("image9") : S3BaseUrl + props.getValue("image9")}
                                    />
                                </View>
                            )}
                        </>
                    )}
                </View>
            )}
        </>
    );
};

const ImagePage = (props) => {
    const images = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));
    const getImage = (imageId) => {
        return images[props.area]?.[props.getValue("Reference")]?.[imageId] ?? Icons.test;
    };
    
    // Check if images exist
    const hasImage5 = hasImage(props, getImage, "image5");
    const hasImage6 = hasImage(props, getImage, "image6");

    return (
        <View>
            <View style={{flexDirection: "row"}}>
                <View style={{width: "60%", flexDirection: "column", height: "100%"}}>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    <View style={{height: height + 6, justifyContent: "center", gap: 20}}>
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
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                    <Text style={{margin: 3, fontSize: 10, width: "100%", textAlign: "center"}}>{imagesLeft[0]}</Text>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                    {hasImage5 && (
                        <View style={{width: "100%", justifyContent: "center", alignItems: "center", flex: 1}}>
                            <Image style={{maxHeight: 200, padding: 8}}
                                   src={props.getValue("image5") == null ? getImage("image5") : S3BaseUrl + props.getValue("image5")}/>
                        </View>
                    )}
                </View>
                <View style={{width: 1, backgroundColor: Colors.Grey, marginHorizontal: 4}}/>
                <View style={{width: "55%", flexDirection: "column"}}>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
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
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                    <Text style={{margin: 2, fontSize: 10, width: "100%", textAlign: "center"}}>{imagesRight[0]}</Text>

                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    {hasImage6 && (
                        <View style={{width: "100%", flexDirection: "row"}}>
                            <View style={{width: "100%", justifyContent: "center", alignItems: "center", flex: 1}}>
                                <Image style={{maxHeight: 200, padding: 8}}
                                       src={props.getValue("image6") == null ? getImage("image6") : S3BaseUrl + props.getValue("image6")}/>
                            </View>
                        </View>
                    )}
                </View>
            </View>
            <View style={{marginTop: 200, padding: 0, flexDirection: "row", display: "flex", width: "100%"}}>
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
                {/* Cover Page */}
                <Page
                    size="A4"
                    orientation="landscape"
                    style={styles.page}
                    stage={props.getValue("stage")}
                >
                    {/* Top Section */}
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
                        <Text
                            style={{
                                fontSize: 14,
                                fontFamily: "Open Sans",
                            }}
                        >
                            PROJECT :
                        </Text>

                        <Text
                            style={{
                                width: "40%",
                                fontSize: 14,
                                marginLeft: 5,
                                fontFamily: "Open Sans",
                                fontWeight: 700,
                            }}
                        >
                            {props.getValue("projectName")}
                        </Text>

                        <Text style={{width: "45%", fontSize: 20, textAlign: "center"}}>{"dwg.ref"}</Text>
                    </View>

                    <View style={styles.blackDivider}/>

                    <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                        <Text style={{fontSize: 15}}>{`AREA :`}</Text>
                        <Text
                            style={{
                                width: "40%",
                                fontSize: 14,
                                marginLeft: 5,
                                fontFamily: "Open Sans",
                                fontWeight: 700, marginLeft: 5}}>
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

                    {/* Revision */}
                    <View style={{marginTop: 4, marginLeft: 120}}>
                        <Text style={{fontSize: 14}}>
                            {props.getValue("revision")
                                ? `(Revision ${props.getValue("revision")})`
                                : "(Revision -)"}
                        </Text>
                    </View>

                    {/* Project Code */}
                    <View
                        style={{
                            position: "absolute",
                            bottom: 60,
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
                                        .split(/\s|,/)
                                        .filter(Boolean)
                                        .map(word => word.charAt(0))
                                        .join("")
                                        .toUpperCase()
                                    : "-";

                                const cleanArea = (props.getValue("areas")?.keys?.[0] || "")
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

                    <View style={{position: "absolute", bottom: 50, right: 20, alignItems: "flex-end"}}>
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
                            const fixtureData = props.getValue("areas").values[area].fixtures.values[reference];
                            
                            return (
                                <React.Fragment key={`${area}-${reference}`}>
                                    {/* Detail Page */}
                                    <Page
                                        size="A4"
                                        orientation="landscape"
                                        style={styles.page}
                                        stage={props.getValue("stage")}
                                          wrap={false}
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
                                            getValue={name => fixtureData[name]}
                                            projectDate={props.getValue("projectDate")}
                                        />
                                    </Page>

                                    {/* Image Page */}
                                    <Page
                                        size="A4"
                                        orientation="landscape"
                                        style={styles.page}
                                        stage={props.getValue("stage")}
                                          wrap={false}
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
                                            getValue={name => fixtureData[name]}
                                            projectDate={props.getValue("projectDate")}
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
    if (!dateString) return "";
    const ms = Date.parse(dateString);
    if (Number.isNaN(ms)) return "";

    const date = new Date(ms);
    date.setHours(date.getHours() + 8);

    return date.toLocaleDateString("en-US", {year: "numeric", month: "long", day: "numeric"});
};