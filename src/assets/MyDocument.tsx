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
Font.registerHyphenationCallback(word => [word]);


// Create styles
const styles = StyleSheet.create({
    PDFViewer: {
        height: "100%",
        width: "100%",
        backgroundColor: Colors.Orange
    },
    page: {
  padding: 32,
  flex: 1,
  flexDirection: "column"
},
    title: {
        fontSize: 24
    },
    titleContainer: {
        flexDirection: "column",
        justifyContent: "flex-end"
    },
    subTitle: {
        fontSize: 10
    },
    orangeDivider: {
        height: 2,
        width: "100%",
        backgroundColor: Colors.Orange,
        marginBottom: 70
    },
    blackDivider: {
        marginBottom: 2,
        marginTop: 1,
        height: 1,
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
    },
    selectedIndicator: {
        backgroundColor: '#e8f5e8',
        borderLeft: '3px solid #4CAF50'
    },
  });

const height = 42;

// Helper function to get selected fixtures from storage
const getSelectedFixtures = () => {
    try {
        const savedSelections = getValueFromStorage(StorageKeys.selectedFixtures);
        return savedSelections ? JSON.parse(savedSelections) : {};
    } catch {
        return {};
    }
};

const DetailPage = (props) => {
    const images = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));
    const getImage = (imageId) => {
        return images[props.area]?.[props.getValue("Reference")]?.[imageId] ?? Icons.test;
    };

    // Get imageLayout from fixture data
    const imageLayout = props.getValue("imageLayout") || "A";

    return (
          <View style={{
  height: "100%",
  width: "100%",
  position: "relative"
}}>
            {/* Selected fixture indicator */}
            <View style={{ 
                position: 'absolute', 
                top: 5, 
                left: 5, 
                padding: '3px 6px', 
                borderRadius: '3px',
                zIndex: 1000 
            }}>
                <Text style={{ fontSize: 8, fontWeight: 'bold', color: 'white' }}>
                    
                </Text>
            </View>
            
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
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                   <View style={{justifyContent: "flex-start", gap: 10}}>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={styles.titles}>{"Design Intent"}</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{(props.getValue(designParamsLeftTitle[0]) || "").toUpperCase()}</Text>
                        </View>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={styles.titles}>For</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{(props.getValue(designParamsLeftTitle[1]) || "").toUpperCase()}</Text>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                    {/* DOUBLE GREY DIVIDER */}

                    <Text
  style={{
    marginTop: 10,
    fontSize: 10,
    width: "100%",
    textAlign: "center",
    fontFamily: "Open Sans",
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
{/* Special Considerations / Customization */}
<View style={{ marginTop: 6 }}>

  {/* Header full width line */}
  <View style={{
    width: "100%",
    height: 1,
    backgroundColor: Colors.Grey,
    marginBottom: 4,
  }}/>

  {/* Header centered under optical */}
  <Text style={{
    fontSize: 9,
    fontFamily: "Open Sans",
    marginLeft: 22,   // ← matches your circled value
    marginBottom: 2,
    marginTop: -6,
    color: Colors.PdfSubtitles,  
  }}>
    Spl Considerations / Customization
  </Text>
  <View style={{
  width: "100%",
  height: 1,
  backgroundColor: Colors.Grey,
  marginTop: -2,
  marginBottom: 2,
}}/>

  {/* Notes row */}
  <View style={{
    flexDirection: "row",
    marginLeft: 143,   // ← same alignment as header
        marginTop: -6,
         maxHeight: 80,
  overflow: "hidden"
  }}>

    {/* Notes label */}
    <Text style={{
      width: 64,       // ← matches circled 64
      fontFamily: "Open Sans",
      fontSize: 9,
      paddingTop: 2,
      color: Colors.PdfSubtitles,  
    }}>
      Notes
    </Text>

    {/* Notes paragraph */}
    <Text style={{
  width: 568,
  fontFamily: "Open Sans",
  fontSize: 9,
  lineHeight: 1.3,
  textAlign: "left",
  marginTop: 3,
  marginLeft: 8,
   color: "#090808",
  flexWrap: "wrap"   // ✅ IMPORTANT
}}>
  {(props.getValue("Special Considerations") || "").toUpperCase()}
</Text>

  </View>
</View>

                </View>

                {/* Vertical Divider */}
                <View style={{width: 1, height: "100%", backgroundColor: Colors.Grey, marginHorizontal: 4}}/>
                 
                {/* Right Panel - Images and Fixture Info */}
                <View style={{width: "55%", height: "100%", flexDirection: "column"}}>
                    <Text
    style={{
        position: "absolute",
        top: -15,
        right: 5,
        fontSize: 9,
        fontFamily: "Open Sans",
        fontWeight: 10,
    }}
>
    LUMINAIRE DATASHEET
</Text>

                    
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    
                    {/* Fixture Info */}
                    <View style={{flexDirection: "row"}}>
                        <View style={{justifyContent: "center", width: "70%", marginLeft: 8}}>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Project</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>
  {(props.project || "").toUpperCase()}
</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Location</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>
  {(props.location || "").toUpperCase()}
</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Area</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>
                                 {props.area?.toUpperCase()}
                                 </Text>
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
                        margin: 6.8
                    }}>{}</Text>
                    
                    <View style={{width: "100%", height: 1,marginTop:1, backgroundColor: Colors.Grey}}/>
                    
                    {/* DYNAMIC IMAGE LAYOUT BASED ON SELECTION */}
                    {imageLayout === "A" ? renderLayoutA(props, getImage) : renderLayoutB(props, getImage)}
                </View>
            </View>
            
            {/* Footer */}
            <View style={{
  position: "absolute",
  bottom: 10,
  left: 0,
  right: 0,
  flexDirection: "row",
  width: "100%"
}}>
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
    
    return (s3Image != null && s3Image !== "") || 
           (localImage != null && localImage !== Icons.test);
};

// Helper function for Layout A
const InfoRow = ({ label, value }) => {
  if (!value) return null;

  return (
    <View
      style={{
        flexDirection: "row",
        marginBottom: 4,
      }}
    >
      {/* LEFT LABEL */}
      <Text
        style={{
          width: "38%",
          fontSize: 9,
          fontFamily: "Open Sans",
          color: Colors.PdfSubtitles,
        }}
      >
        {label}
      </Text>

      {/* RIGHT VALUE */}
      <Text
  style={{
    width: "68%",
    fontSize: 8,
    fontFamily: "Open Sans",
    fontWeight: 400,
    lineHeight: 1.6,
  }}
>
        {(value || "").toUpperCase()}
      </Text>
    </View>
  );
};

const renderLayoutA = (props, getImage) => {
    const hasImage1 = hasImage(props, getImage, "image1");
    const hasImage2 = hasImage(props, getImage, "image2");
    const hasImage3 = hasImage(props, getImage, "image3");
    const hasImage4 = hasImage(props, getImage, "image4");
    const imageCount = [hasImage2, hasImage3, hasImage4].filter(Boolean).length;
    const hasImage10 = hasImage(props, getImage, "image10");
    const hasImage14 = hasImage(props, getImage, "image14");
    const hasImage15 = hasImage(props, getImage, "image15");
   const bottomCount = [hasImage10, hasImage14, hasImage15].filter(Boolean).length;

    const manufacturer = props.getValue("Manufacturer");
    const catalogueNo = props.getValue("Catalogue No.");
    const accessories = props.getValue("Accessories");
    const equivalentMakes = props.getValue("Equivalent Makes");

    return (
        <>
            {/* Top Row: Project Typified On Box + Image 1 (if exists) */}
            <View style={{width: "100%", flexDirection: "row", marginBottom: hasImage1 ? 4 : 0}}>
                {/* Project Typified On Section */}
                <View
  style={{
    width: hasImage1 ? "50%" : "100%",
    paddingRight: 8,
  }}
>

                   
                    
                    {/* Manufacturer */}
                   <View style={{ marginBottom: 8 }}>
  <Text
    style={{
      ...styles.titles,
      marginBottom: 6,
    }}
  >
    Project Typified On
  </Text>

  <InfoRow label="Manufacturer" value={manufacturer} />
  <InfoRow label="Catalogue No." value={catalogueNo} />
  <InfoRow label="Accessories" value={accessories} />
  <InfoRow label="Equivalent Makes" value={equivalentMakes} />
</View>


                </View>
                
                {hasImage1 && (
                    <>
                        <View style={{width: 1, height: 180, backgroundColor: Colors.Grey, marginHorizontal: 8}}/>
                        
                        <View style={{width: "50%", justifyContent: "center", alignItems: "center"}}>
                            <Image style={{maxHeight: 150, maxWidth: "80%", padding: 8}}
                                   src={props.getValue("image1") == null ? getImage("image1") : S3BaseUrl + props.getValue("image1")}/>
                        </View>
                    </>
                )}
            </View>
            
            {/* Horizontal divider between Project Typified On and bottom images */}
            {hasImage1 && (hasImage2 || hasImage3 || hasImage4) && (
  <View
    style={{
      width: "100%",
      height: 1,
      backgroundColor: Colors.Grey,
      marginTop: -5,    // ← moves divider UP
      marginBottom: 2,
    }}
  />
)}


            
{/* Bottom Row: Images 2, 3, 4 */}
{(hasImage2 || hasImage3 || hasImage4) && (() => {
  const imgs = [
    hasImage2 ? (props.getValue("image2") ? S3BaseUrl + props.getValue("image2") : getImage("image2")) : null,
    hasImage3 ? (props.getValue("image3") ? S3BaseUrl + props.getValue("image3") : getImage("image3")) : null,
    hasImage4 ? (props.getValue("image4") ? S3BaseUrl + props.getValue("image4") : getImage("image4")) : null,
  ].filter(Boolean);

  // case: only one image → do not stretch
  if (imgs.length === 1) {
    return (
      <View style={{
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8
      }}>
        <Image
          style={{
            width: 140,          // FIXED SIZE NO STRETCH
            objectFit: "contain"
          }}
          src={imgs[0]}
        />
      </View>
    );
  }

  // case: multiple images → old behavior
  return (
    <View
  style={{
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 6,
  }}
>
      {imgs.map((src, i) => (
  <View
    key={i}
    style={{
      width: 140,          // ⭐ fixed box
      height: 90,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Image
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
      }}
      src={src}
    />
  </View>
))}
    </View>
  );
})()}


 {bottomCount > 0 && (() => {

  const bottomImages = [
    hasImage10
      ? (props.getValue("image10")
          ? S3BaseUrl + props.getValue("image10")
          : getImage("image10"))
      : null,

    hasImage14
      ? (props.getValue("image14")
          ? S3BaseUrl + props.getValue("image14")
          : getImage("image14"))
      : null,

    hasImage15
      ? (props.getValue("image15")
          ? S3BaseUrl + props.getValue("image15")
          : getImage("image15"))
      : null,
  ].filter(Boolean);

  return (
    <>
      <View
        style={{
          width: "100%",
          height: 1,
          backgroundColor: Colors.Grey,
          marginVertical: 4,
        }}
      />

      {/* ⭐ SINGLE IMAGE (LANDSCAPE SAFE) */}
      {bottomImages.length === 1 ? (
        <View
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 6,
          }}
        >
          <Image
            style={{
              width: "85%",      // ⭐ landscape look
              maxHeight: 100,
              objectFit: "contain",
            }}
            src={bottomImages[0]}
          />
        </View>
      ) : (

        /* MULTIPLE IMAGES */
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "center",
            gap: 20,
            alignItems: "center",
          }}
        >
          {bottomImages.map((src, i) => (
            <View
              key={i}
              style={{
                width: 120,
                height: 80,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                }}
                src={src}
              />
            </View>
          ))}
        </View>
      )}
    </>
  );
})()}


        </>
    );
};

// Helper function for Layout B
const renderLayoutB = (props, getImage) => {

    const hasImage7 = hasImage(props, getImage, "image7");
    const hasImage8 = hasImage(props, getImage, "image8");
    const hasImage9 = hasImage(props, getImage, "image9");
    const hasImage11 = hasImage(props, getImage, "image11");
    const hasImage12 = hasImage(props, getImage, "image12");
    const hasImage13 = hasImage(props, getImage, "image13");

    const bottomCount = [hasImage11, hasImage12, hasImage13].filter(Boolean).length;

    const manufacturer = props.getValue("Manufacturer");
    const catalogueNo = props.getValue("Catalogue No.");
    const accessories = props.getValue("Accessories");
    const equivalentMakes = props.getValue("Equivalent Makes");

    return (
        <>
            {/* MAIN ROW */}
            <View style={{ width: "100%", flexDirection: "row" }}>

                {/* ================= LEFT SIDE ================= */}
                <View style={{ width: "50%", paddingRight: 8 }}>

                    <View style={{ marginBottom: 8 }}>
                        <Text style={{ ...styles.titles, marginBottom: 6 }}>
                            Project Typified On
                        </Text>

                        <InfoRow label="Manufacturer" value={manufacturer} />
                        <InfoRow label="Catalogue No." value={catalogueNo} />
                        <InfoRow label="Accessories" value={accessories} />
                        <InfoRow label="Equivalent Makes" value={equivalentMakes} />
                    </View>

                    {/* IMAGE 8 BELOW PROJECT TYPO */}
                    {hasImage8 && (
                        <>
                            <View
                                style={{
                                    width: "100%",
                                    height: 1,
                                    backgroundColor: Colors.Grey,
                                    marginVertical: 6,
                                }}
                            />

                            <View style={{ alignItems: "center", justifyContent: "center" }}>
                                <Image
                                    style={{
                                        maxHeight: 150,
                                        maxWidth: "105%",
                                        objectFit: "contain",
                                    }}
                                    src={
                                        props.getValue("image8")
                                            ? S3BaseUrl + props.getValue("image8")
                                            : getImage("image8")
                                    }
                                />
                            </View>
                        </>
                    )}
                </View>

                {/* VERTICAL DIVIDER */}
                <View style={{ width: 1, backgroundColor: Colors.Grey, marginHorizontal: 8 }} />

                {/* ================= RIGHT SIDE IMAGE 7 ================= */}
                {hasImage7 && (
                    <View
                        style={{
                            width: "50%",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Image
                            style={{
                                maxHeight: 300,
                                maxWidth: "95%",
                                objectFit: "contain",
                            }}
                            src={
                                props.getValue("image7")
                                    ? S3BaseUrl + props.getValue("image7")
                                    : getImage("image7")
                            }
                        />
                    </View>
                )}
            </View>

            {/* IMAGE 9 BELOW (OPTIONAL) */}
            {(hasImage9 || hasImage11) && (
  <>
    <View
      style={{
        width: "100%",
        height: 1,
        backgroundColor: Colors.Grey,
        marginVertical: 6,
      }}
    />

    <View
      style={{
        width: "100%",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
      }}
    >
      {hasImage9 && (
        <Image
          style={{
            maxHeight: 90,
            maxWidth: "40%",
            objectFit: "contain",
          }}
          src={
            props.getValue("image9")
              ? S3BaseUrl + props.getValue("image9")
              : getImage("image9")
          }
        />
      )}

      {hasImage11 && (
        <Image
          style={{
            maxHeight: 90,
            maxWidth: "40%",
            objectFit: "contain",
          }}
          src={
            props.getValue("image11")
              ? S3BaseUrl + props.getValue("image11")
              : getImage("image11")
          }
        />
      )}
    </View>
  </>
)}

            {/* BOTTOM ICON ROW */}
            {bottomCount > 0 && (
                <>
                    <View style={{ width: "100%", height: 1, backgroundColor: Colors.Grey, marginVertical: 4 }} />

                    <View style={{
                        width: "100%",
                        flexDirection: "row",
                        justifyContent: "center",
                        gap: 20,
                        alignItems: "center"
                    }}>

                        

                        {hasImage12 && (
                            <View style={{ width: 120, height: 80, justifyContent: "center", alignItems: "center" }}>
                                <Image
                                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                                    src={props.getValue("image12") ? S3BaseUrl + props.getValue("image12") : getImage("image12")}
                                />
                            </View>
                        )}

                        {hasImage13 && (
                            <View style={{ width: 120, height: 80, justifyContent: "center", alignItems: "center" }}>
                                <Image
                                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                                    src={props.getValue("image13") ? S3BaseUrl + props.getValue("image13") : getImage("image13")}
                                />
                            </View>
                        )}

                    </View>
                </>
            )}
        </>
    );
};
const ImagePage = (props) => {
    const images = JSON.parse(getValueFromStorage(StorageKeys.images, "{}"));
    const getImage = (imageId) => {
        return images[props.area]?.[props.getValue("Reference")]?.[imageId] ?? Icons.test;
    };
    
    const hasImage5 = hasImage(props, getImage, "image5");
    const hasImage6 = hasImage(props, getImage, "image6");

    return (
          <View style={{ flex: 1 }}>
            {/* Selected fixture indicator */}
            <View style={{ 
                position: 'absolute', 
                top: 5, 
                left: 5, 
                padding: '3px 6px', 
                borderRadius: '3px',
                zIndex: 1000 
            }}>
                <Text style={{ fontSize: 8, fontWeight: 'bold', color: 'white' }}>
                    
                </Text>
            </View>
            
            <View style={{flexDirection: "row"}}>
                <View style={{width: "60%", flexDirection: "column", height: "100%"}}>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    <View style={{height: height, justifyContent: "flex-start", gap: 10}}>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={{...styles.titles}}>Design Intent</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{(props.getValue(designParamsLeftTitle[0]) || "").toUpperCase()}</Text>
                        </View>
                        <View style={{flexDirection: "row", justifyContent: "flex-end"}}>
                            <Text style={{...styles.titles}}>For</Text>
                            <Text style={{
                                width: "55%",
                                marginLeft: 12,
                                fontSize: 9,
                                verticalAlign: "sub"
                            }}>{(props.getValue(designParamsLeftTitle[1]) || "").toUpperCase()}</Text>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    {/* Show the title only if user added one */}
{props.getValue("Application Image Title") && (
  <Text style={{
    margin: 3,
    fontSize: 10,
    width: "100%",
    textAlign: "center"
  }}>
    {props.getValue("Application Image Title")}
  </Text>
)}


                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                   {hasImage5 && (
  <View
    style={{
      width: "100%",
      height: 350,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 10,
    }}
  >
    <Image
      style={{
        maxWidth: "100%",
        maxHeight: "100%",
        objectFit: "contain",
      }}
      src={
        props.getValue("image5")
          ? S3BaseUrl + props.getValue("image5")
          : getImage("image5")
      }
    />
  </View>
)}


                </View>
                <View style={{width: 1, backgroundColor: Colors.Grey, marginHorizontal: 4}}/>
                <View style={{width: "55%", flexDirection: "column", position: "relative"}}>
              <Text
    style={{
        position: "absolute",
        top: -15,
        right: 5,
        fontSize: 9,
        fontFamily: "Open Sans",
        fontWeight: 10,
        backgroundColor: "white",
        paddingLeft: 4,
    }}
>
    LUMINAIRE DATASHEET
</Text>

                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                    <View style={{flexDirection: "row"}}>
                        <View style={{justifyContent: "center", width: "70%", marginLeft: 8}}>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Project</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>
  {(props.project || "").toUpperCase()}
</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Location</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>
  {(props.location || "").toUpperCase()}
</Text>
                            </View>
                            <View style={{flexDirection: "row", justifyContent: "flex-start"}}>
                                <Text style={{...styles.titles, width: "25%"}}>Area</Text>
                                <Text style={{fontSize: 9, verticalAlign: "sub"}}>
                                 {props.area?.toUpperCase()}
                                </Text>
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

                 {/* Show the title only if user added one */}
{props.getValue("MANUFACTURER MOUNTING INSTRUCTIONS") && (
  <Text style={{
    margin: 3,
    fontSize: 10,
    width: "100%",
    textAlign: "center"
  }}>
    {props.getValue("MANUFACTURER MOUNTING INSTRUCTIONS")}
  </Text>
)}

                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>
                  {hasImage6 && (
  <View
    style={{
      width: "100%",
      minHeight: 240,   // small images become 240
      maxHeight: 350,   // tall images stop at 350
      justifyContent: "center",
      alignItems: "center",
      marginTop: 10,
    }}
  >
    <Image
      style={{
        maxWidth: "100%",
        maxHeight: 350,
        objectFit: "contain",
      }}
      src={
        props.getValue("image6")
          ? S3BaseUrl + props.getValue("image6")
          : getImage("image6")
      }
    />
  </View>
)}                 
   

                </View>
            </View>
            <View style={{
  marginTop: (hasImage5 || hasImage6) ? 70 : 430,
  padding: 0,
  flexDirection: "row",
  display: "flex",
  width: "100%"
}}>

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
    );
}

// Create Document Component
export const MyDocument = (props) => {
    const pdfType = localStorage.getItem("pdfType");
const controlData = JSON.parse(localStorage.getItem("pdfData") || "{}");

  if (pdfType === "control" && controlData && controlData.rows) {
  return (
    <PDFViewer style={styles.PDFViewer} showToolbar={true}>
      <Document>

        {/* ✅ FIRST PAGE (HEADER ONLY) */}
        <Page size="A4" orientation="landscape" style={{ padding: 40 }}>

          <View style={{ width: "100%" }}>

            {/* TOP ROW */}
            <View style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start"
            }}>

              {/* LEFT */}
              <View style={{ width: "60%" }}>
                <Text style={{
                  fontSize: 24,
                  color: "#7a7a7a",
                  fontWeight: 700
                }}>
                  control schedule
                </Text>

                <Text style={{
                  fontSize: 10,
                  marginTop: 6
                }}>
                  {formatDate(controlData.date)}
                </Text>
              </View>

              {/* RIGHT LOGO */}
              <Image
                src={Images.dmBig}
                style={{ width: 130,marginTop: 10, height: 30 }}
              />

            </View>

            {/* ORANGE LINE */}
            <View style={{
              width: "100%",
              height: 3,
              backgroundColor: "#f15a24",
              marginTop: 1
            }}/>

          </View>
          {/* PROJECT + AREA + DWG */}
<View style={{ marginTop: 80 }}>

  <View style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start"
  }}>

    {/* LEFT SIDE */}
    <View style={{ width: "70%" }}>

      {/* PROJECT */}
      <Text style={{ fontSize: 12, marginLeft: 15}}>
        PROJECT :{" "}
        <Text style={{ fontWeight: 700 }}>
          {(controlData.projectName || controlData.project || "").toUpperCase()}
          {controlData.location ? `, ${controlData.location.toUpperCase()}` : ""}
        </Text>
      </Text>

      {/* AREA */}
      <Text style={{ fontSize: 12, marginTop: 4 , marginLeft: 38}}>
        AREA :{" "}
        <Text style={{ fontWeight: 700 }}>
          {(controlData.area || "").toUpperCase()}
        </Text>
      </Text>

      {/* REVISION */}
      <Text style={{ fontSize: 10, marginTop: 2, marginLeft: 80}}>
        (Revision {controlData.revision || "0"})
      </Text>

    </View>

    {/* RIGHT SIDE */}
    <View style={{ width: "30%" }}>
      <Text style={{ fontSize: 10, textAlign: "right" }}>
        dwg ref.
      </Text>

      <Text style={{ fontSize: 10, textAlign: "right", marginTop: 5 }}>
        {controlData.dwgRef || ""}
      </Text>
    </View>

  </View>

  {/* BLACK LINE */}
  <View style={{
    height: 1,
    backgroundColor: "black",
    marginTop: -30
  }}/>

</View>
        </Page>
        <View style={{
  position: "absolute",
  bottom: -510,
  right: -210,
  alignItems: "flex-end"
}}>

  <Text style={{ fontSize: 10 }}>
    3rd Floor Bhanot Apartment
  </Text>

  <Text style={{ fontSize: 10 }}>
    4, Local Shopping Center
  </Text>

  <Text style={{ fontSize: 10 }}>
    Pushpa Vihar New Delhi 62
  </Text>

  <Text style={{ fontSize: 10 }}>
    Ph: +91-11-41827115
  </Text>

</View>

        {/* ✅ SECOND PAGE */}
<Page size="A4" orientation="landscape" style={{ padding: 20 }}>

  {/* LEFT CONTENT (UNCHANGED) */}
  <View>
    <View style={{
      width: "100%",
      height: 1,
      backgroundColor: "#bfbfbf",
      marginTop: 30
    }}/>

    {/* PROJECT */}
    <View style={{ flexDirection: "row", marginBottom: 4 }}>
      <Text style={{ width: 60, fontSize: 10 }}>Project</Text>
      <Text style={{ fontSize: 10, fontWeight: 700 }}>
                  {(controlData.projectName || controlData.project || "").toUpperCase()}
      </Text>
    </View>

    {/* LOCATION */}
    <View style={{ flexDirection: "row", marginBottom: 4 }}>
      <Text style={{ width: 60, fontSize: 10 }}>Location</Text>
      <Text style={{ fontSize: 10, fontWeight: 700 }}>
        {(controlData.location || "").toUpperCase()}
      </Text>
    </View>

    {/* AREA */}
    <View style={{ flexDirection: "row" }}>
      <Text style={{ width: 60, fontSize: 10 }}>Area</Text>
      <Text style={{ fontSize: 10, fontWeight: 700 }}>
        {(controlData.area || "").toUpperCase()}
      </Text>
    </View>
  </View>

  {/* ✅ ADD THIS BLOCK (CSCH FIXED POSITION) */}
  <View style={{
    position: "absolute",
    top: 50,
    right: 20,
    alignItems: "flex-end"
  }}>

    <View style={{
      backgroundColor: "#bfbfbf",
      width: 100,
      height: 48,
      justifyContent: "center",
      alignItems: "center"
    }}>
      <Text style={{
        fontSize: 18,
        color: "#fff",
        fontWeight: 700,
        marginBottom: 4
      }}>
        CSCH
      </Text>
    </View>

  </View>

  {/* BOTTOM LINE */}
  <View style={{
    width: "100%",
    height: 1,
    backgroundColor: "#bfbfbf",
    marginTop: 6
  }}/>

  <View style={{
    width: "100%",
    height: 1,
    backgroundColor: "#bfbfbf",
    marginTop: 10
  }}/>
  <View style={{ marginTop: 2 }}>

  <Text style={{ fontSize: 14, fontWeight: 700 }}>
    Control Sub System - {controlData.controlSubSystem || ""}
  </Text>

  <Text style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>
    No. of Control Panels - {controlData.noOfControlPanels || ""}
  </Text>

</View>

  {/* TABLE */}
  {controlData.rows?.map((row, i) => (
    <Text key={i}>
      {row.domain} | {row.controlGroup} | {row.fixture} | {row.qty} | {row.area}
    </Text>
  ))}

</Page>

      </Document>
    </PDFViewer>
  );
}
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

    // Get selected fixtures from storage
    const selectedFixtures = getSelectedFixtures();
    
    // Calculate which fixtures are selected and organize them by area
    let selectedFixtureCount = 0;
    const selectedAreas = [];
    
    // If no fixtures are selected, show all fixtures (backward compatibility)
    const showAllFixtures = Object.keys(selectedFixtures).length === 0;
    
    props.getValue("areas")?.keys.forEach(areaName => {
        const areaFixtures = props.getValue("areas").values[areaName].fixtures.keys;
        let selectedInArea = [];
        
        if (showAllFixtures) {
            // Show all fixtures if none are selected
            selectedInArea = areaFixtures;
        } else {
            // Show only selected fixtures
            selectedInArea = areaFixtures.filter(fixture => selectedFixtures[fixture]);
        }
        
        if (selectedInArea.length > 0) {
            selectedAreas.push({
                name: areaName,
                fixtures: selectedInArea
            });
            selectedFixtureCount += selectedInArea.length;
        }
    });

    // Calculate total pages
    const totalPages = (selectedFixtureCount * 2) + 1; 

    return (
        <PDFViewer showToolbar={true} style={styles.PDFViewer}>
            <Document>
                {/* Cover Page - Always show */}
                <Page
                    size="A4"
                    orientation="landscape"
                    style={styles.page}
                    stage={props.getValue("stage")}
                >
                    {/* Top Section */}
                    <View style={{display: "flex", flexDirection: "row"}}>
                        <View style={[styles.titleContainer]}>
                            <Text style={{
    fontSize: 20,
    fontFamily: "Open Sans",
    fontWeight: 700,
    color: "#777777",
    letterSpacing: 1,
    marginTop: 10   
}}>
    SPEC
</Text>
                            <Text style={styles.subTitle}>{formatDate(props.getValue('projectDate'))}</Text>
                        </View>
                        <View style={{flex: 1}}/>
                        <View style={{ justifyContent: "flex-end" }}>
  <Image
    style={{
      height: 30,        
      marginTop: 10,
      marginRight: 5,      
    }}
    src={Images.dmBig}
  />
</View>
                    </View>

                    <View style={styles.orangeDivider}/>

                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start"}}>
                       <View
  style={{
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",   
    marginBottom: -5,
    marginLeft: 18,
    height: 25,              
  }}
>
  <Text style={{ fontSize: 14 }}>
  PROJECT :{" "}
  <Text style={{ fontWeight: 700 }}>
    {(props.getValue("projectName") || "").toUpperCase()}
    {" "}
    {(props.getValue("location") || "").toUpperCase()}
  </Text>
</Text>
</View>


                        <Text style={{width: "45%", fontSize: 18, textAlign: "center", paddingLeft: 50, }}>{"dwg.ref"}</Text>
                    </View>

                    <View style={styles.blackDivider}/>

                  <View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    minHeight: 90,
  }}
>
  {/* LEFT SIDE */}
  <View style={{ width: "55%", marginLeft: 44.5 }}>
<Text style={{ fontSize: 14, marginTop: 1 }}>
  AREA :{" "}
  <Text style={{ fontWeight: 700 }}>
    {props.getValue("areas")?.keys.map(a => a.toUpperCase()).join(", ")}
  </Text>
</Text>


    <Text style={{ fontSize: 10, marginTop: 1,marginLeft: 50,}}>
      {props.getValue("revision")
        ? `(Revision ${props.getValue("revision")})`
        : "(Revision -)"}
    </Text>
  </View>

  {/* RIGHT SIDE — DWG VALUES */}
  <View
  style={{
    width: "50%",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  <Text
    style={{
      fontSize: 12,
      textAlign: "center",
      width: "100%",
      flexWrap: "wrap",
    }}
  >
    {(props.getValue("dwgRef") || "").replace(/\n/g, " ")}
  </Text>
</View>
</View>

                    {/* Selected Fixtures Summary */}
                    <View style={{ 
                        marginTop: 20, 
                        marginLeft: 120,
                        padding: 10,
                        borderRadius: 5,
                        border: '1px solid',
                    
                    }}>
                        <Text style={{fontSize: 12, fontWeight: 'bold', marginBottom: 5}}>
                            {showAllFixtures ? '' : ''}
                        </Text>
                        <Text style={{fontSize: 10}}>
                            {showAllFixtures 
                                ? ''
                                : ``}
                        </Text>
                        {!showAllFixtures && (
                            <Text style={{fontSize: 9, color: '#666', marginTop: 5}}>
                            </Text>
                        )}
                    </View>

                    {/* Project Code */}
                    <View
                        style={{
                            position: "absolute",
                            bottom: 40,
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

                {/* If no fixtures at all, show message page */}
                {pdfType !== "control" && selectedFixtureCount === 0 ? (
                    <Page
                        size="A4"
                        orientation="landscape"
                        style={styles.page}
                        stage={props.getValue("stage")}
                    >
                        <View style={{ 
                            display: 'flex', 
                            justifyContent: 'center', 
                            alignItems: 'center',
                            height: '100%',
                            padding: 40
                        }}>
                            <Text style={{ 
                                fontSize: 18, 
                                color: '#666',
                                fontWeight: 'bold',
                                marginBottom: 20
                            }}>
                                No Fixtures Available
                            </Text>
                            <Text style={{ 
                                fontSize: 12, 
                                color: '#999',
                                textAlign: 'center'
                            }}>
                                There are no fixtures to display in the PDF.{'\n'}
                                Please add fixtures to the project first.
                            </Text>
                        </View>
                    </Page>
                ) : pdfType !== "control" && (
                    /* Detail Pages for Selected Fixtures */
                    selectedAreas.map((area, areaIndex) => {
                        let fixtureIndexOffset = 0;
                        
                        // Calculate offset for page numbers
                        for (let i = 0; i < areaIndex; i++) {
                            fixtureIndexOffset += selectedAreas[i].fixtures.length;
                        }
                        
                        return area.fixtures.map((reference, referenceIndex) => {
                            const fixtureData = props.getValue("areas").values[area.name].fixtures.values[reference];
                            const pageIndex = fixtureIndexOffset + referenceIndex;
                            
                            return (
                                <React.Fragment key={`${area.name}-${reference}`}>
                                    {/* Detail Page - Page 1 */}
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
                                            area={area.name}
                                            pageNumber={pageIndex * 2 + 2} // +2 because cover is page 1
                                            totalPages={totalPages}
                                            dwg={props.getValue("dwgRef")}
                                            revision={props.getValue("revision")}
                                            stage={props.getValue("stage")}
                                            getValue={name => fixtureData[name]}
                                            projectDate={props.getValue("projectDate")}
                                        />
                                    </Page>

                                    {/* Image Page - Page 2 */}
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
                                            pageNumber={pageIndex * 2 + 3} // +3 because cover is page 1
                                            totalPages={totalPages}
                                            dwg={props.getValue("dwgRef")}
                                            area={area.name}
                                            revision={props.getValue("revision")}
                                            stage={props.getValue("stage")}
                                            getValue={name => fixtureData[name]}
                                            projectDate={props.getValue("projectDate")}
                                        />
                                    </Page>
                                </React.Fragment>
                            );
                        });
                    })
                )}

            </Document>
        </PDFViewer>
    );
};

const formatDate = (dateString) => {
    if (!dateString) return "";
    const ms = Date.parse(dateString);
    if (Number.isNaN(ms)) return "";

    const date = new Date(ms);
    date.setHours(date.getHours() + 8);

    return date.toLocaleDateString("en-US", {year: "numeric", month: "long", day: "numeric"});
};