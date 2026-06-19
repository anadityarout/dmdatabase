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

const TableRow = ({
  no,
  code,
  desc,
}: {
  no: string;
  code: string;
  desc: string;
}) => (
  <View
    style={{
      flexDirection: "row",
      borderBottom: "1px solid #B5B5B5",
      height: 16,
      alignItems: "center",
    }}
  >
    <Text
      style={{
        width: 16,
        fontSize: 7,
        textAlign: "right",
        paddingRight: 2,
      }}
    >
      {no}
    </Text>

    <Text
      style={{
        width: 32,
        fontSize: 7,
        fontWeight: 700,
        borderLeft: "1px solid #B5B5B5",
        borderRight: "1px solid #B5B5B5",
        paddingLeft: 2,
      }}
    >
      {code}
    </Text>

    <Text
      style={{
        flex: 1,
        fontSize: 7,
        paddingLeft: 4,
      }}
    >
      {desc}
    </Text>
  </View>
);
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

    const detailImageValues = [
        "image1","image2","image3","image4",
        "image7","image8","image9",
        "image10","image11","image12","image13","image14","image15"
    ].map(k => props.getValue(k));

    const [, setPrefetchTick] = React.useState(0);

    React.useEffect(() => {
        const urls = detailImageValues
            .map(buildImageUrl)
            .filter(Boolean);

        let active = true;
        Promise.all(urls.map(prefetchImage)).then(() => {
            if (active) setPrefetchTick(t => t + 1);
        });

        return () => { active = false; };
    }, detailImageValues);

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
    const fieldName = finalItem.trim();
    const value = props.getValue(fieldName);

    if (value) {

        // Temperature
        if (item === "T Ambient | T Maximum") {
            return value + "°C";
        }

        // Weight
        if (fieldName === "Weight (kg)") {
            return value + " kg";
        }

        

        // System Lumen
        if (fieldName === "System Lumen") {
            return value + " lm";
        }

        // System Lumen/Watt
        if (fieldName === "System Lumen/Watt") {
            return value + " lm/w";
        }
        

        return String(value)
  .replace(/≤/g, "≤")
  .replace(/≥/g, "≥");
    }

    return null;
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
    marginLeft: 22,   // ? matches your circled value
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
    marginLeft: 143,   // ? same alignment as header
        marginTop: -6,
         maxHeight: 100,
  overflow: "hidden"
  }}>

    {/* Notes label */}
    <Text style={{
      width: 64,       // ? matches circled 64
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
  flexWrap: "wrap"   // ? IMPORTANT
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
    backgroundColor: Colors.Grey,
    flexDirection: "row",
    paddingHorizontal: 4,
    justifyContent: "flex-end"
}}>
                                <View
  style={{
    margin: -1,
    backgroundColor: Colors.Grey,
    width: "100%",
    height: 42,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  {(() => {
    const ref = props.getValue("Reference") || "";
    const match = ref.match(/^([^(]+)(\(.*\))$/);

    if (match) {
      return (
        <>
          {/* Fixture always center */}
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              marginTop: -0.2,
            }}
          >
            {match[1]}
          </Text>

          {/* Option below */}
          <Text
            style={{
              position: "absolute",
              bottom: -1,
              fontSize: 7,
              textAlign: "center",
            }}
          >
            {match[2]}
          </Text>
        </>
      );
    }

    return (
      <Text
        style={{
          fontSize: 16,
          textAlign: "center",
        }}
      >
        {ref}
      </Text>
    );
  })()}
</View>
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
  bottom: 1,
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
                
                <View style={{flex: 1, justifyContent: "flex-end", marginRight: "-23px"}}>
                    <Text style={{fontSize: 9, textAlign: "right"}}>
                        {(() => {
                            const dateObj = new Date(props.projectDate || new Date());
                            const dd = String(dateObj.getDate()).padStart(2, "0");
                            const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
                            const yy = String(dateObj.getFullYear()).slice(-2);
                            const revision = props.revision || "";
                            const projectInitial = props.project
  ? props.project
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2) // first 2 words only
      .map(word => word.charAt(0))
      .join("")
      .toUpperCase()
  : "-";

const locationInitial = props.location
  ? props.location.trim().charAt(0).toUpperCase()
  : "";

const projectCode = `${projectInitial}${locationInitial}`;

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

                            return `${yy}${mm}${dd}${revision}${projectCode}_${areaShort}_${stage}_${areaCode}`;
                        })()}
                    </Text>
                </View>

                <View style={{ width: 50 }}>
                    <Text style={{
                        fontSize: 7,
                        textAlign: "right",
                        marginBottom: "4px"
                    }}>{`Page ${props.pageNumber}/${props.totalPages}`}</Text>
                    <Image style={{ width: 26, height: 26,marginLeft: 24 }} src={Images.dmSmall} source={Images.dmSmall} />
                </View>
            </View>
        </View>
    )
}

// Image prefetch cache to avoid renderer fetch issues in some browsers
const imageBlobCache = new Map();
const imageFetchInFlight = new Map();
const EMPTY_IMAGE_DATA_URL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
const IMAGE_FETCH_SESSION_KEY = String(Date.now());

const buildImageUrl = (raw) => {
    if (raw == null || raw === "") return null;
    if (typeof raw !== "string") return null;

    const trimmed = raw.trim();
    if (trimmed === "") return null;
    if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) return trimmed;

    const full = /^https?:\/\//i.test(trimmed) ? trimmed : S3BaseUrl + trimmed;
    const separator = full.includes("?") ? "&" : "?";
    return encodeURI(`${full}${separator}pdfFetch=${IMAGE_FETCH_SESSION_KEY}`);
};

const prefetchImage = async (url) => {
    if (!url || imageBlobCache.has(url) || imageFetchInFlight.has(url)) {
        return;
    }

    const p = (async () => {
        try {
            console.log("[pdf] prefetch start", url);
            const res = await fetch(url, { mode: "cors", cache: "no-store" });
            if (!res.ok) {
                console.warn("[pdf] prefetch non-200", res.status, url);
                return;
            }
            const blob = await res.blob();
            const dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
            imageBlobCache.set(url, dataUrl);
            console.log("[pdf] prefetch cached", url, dataUrl?.slice?.(0, 32));
        } catch (err) {
            console.error("[pdf] prefetchImage: fetch failed", url, err);
        }
    })();

    imageFetchInFlight.set(url, p);
    try {
        await p;
    } finally {
        imageFetchInFlight.delete(url);
    }
};

const resolveImageSrc = (raw, fallback) => {
    const built = buildImageUrl(raw);
    if (!built) return fallback;

    const cached = imageBlobCache.get(built);
    if (!cached) {
        console.log("[pdf] resolveImageSrc placeholder", built);
    } else {
        console.log("[pdf] resolveImageSrc cached", built, cached.slice(0, 32));
    }
    return cached || EMPTY_IMAGE_DATA_URL;
};
// Helper function to check if image exists
const hasImage = (props, getImage, imageId) => {
    const s3Image = props.getValue(imageId);
    const localImage = getImage(imageId);
    
    return (s3Image != null && s3Image !== "") || 
           (localImage != null && localImage !== Icons.test);
};

// Helper function for Layout A
const InfoRow = ({ label, value }) => {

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
          width: "40%",
          fontSize: 9,
          fontFamily: "Open Sans",
          color: "#6d6d6d",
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
   width: "50%",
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
                
                {/* ALWAYS SHOW DIVIDER */}
<View
  style={{
    width: 1,
    backgroundColor: Colors.Grey,
    marginHorizontal: 8,
    height: hasImage1 ? 180 : 120
  }}
/>

{/* IMAGE ONLY IF EXISTS */}
{hasImage1 && (
  <View style={{ width: "50%", justifyContent: "center", alignItems: "center" }}>
    <Image
      style={{ maxHeight: 150, maxWidth: "80%", padding: 8 }}
      src={
        props.getValue("image1")
          ? resolveImageSrc(props.getValue("image1"), getImage("image1"))
          : getImage("image1")
      }
    />
  </View>
)}
            </View>
            
            {/* Horizontal divider between Project Typified On and bottom images */}
            {(hasImage2 || hasImage3 || hasImage4) && (
  <View
    style={{
      width: "100%",
      height: 1,
      backgroundColor: Colors.Grey,
      marginTop: 6,
      marginBottom: 4,
    }}
  />
)}


            
{/* Bottom Row: Images 2, 3, 4 */}
{(hasImage2 || hasImage3 || hasImage4) && (() => {
  const imgs = [
    hasImage2 ? (props.getValue("image2") ? resolveImageSrc(props.getValue("image2"), getImage("image2")) : getImage("image2")) : null,
    hasImage3 ? (props.getValue("image3") ? resolveImageSrc(props.getValue("image3"), getImage("image3")) : getImage("image3")) : null,
    hasImage4 ? (props.getValue("image4") ? resolveImageSrc(props.getValue("image4"), getImage("image4")) : getImage("image4")) : null,
  ].filter(Boolean);

  // case: only one image ? do not stretch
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

  // case: multiple images ? old behavior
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
      width: 140,          // ? fixed box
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
          ? resolveImageSrc(props.getValue("image10"), getImage("image10"))
          : getImage("image10"))
      : null,

    hasImage14
      ? (props.getValue("image14")
          ? resolveImageSrc(props.getValue("image14"), getImage("image14"))
          : getImage("image14"))
      : null,

    hasImage15
      ? (props.getValue("image15")
          ? resolveImageSrc(props.getValue("image15"), getImage("image15"))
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

      {/* ? SINGLE IMAGE (LANDSCAPE SAFE) */}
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
              width: "85%",      // ? landscape look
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
                marginTop: 10,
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
                                            ? resolveImageSrc(props.getValue("image8"), getImage("image8"))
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
                                maxHeight: 265,
                                maxWidth: "95%",
                                objectFit: "contain",
                            }}
                            src={
                                props.getValue("image7")
                                    ? resolveImageSrc(props.getValue("image7"), getImage("image7"))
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
              ? resolveImageSrc(props.getValue("image9"), getImage("image9"))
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
              ? resolveImageSrc(props.getValue("image11"), getImage("image11"))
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
    justifyContent: "flex-start",   // ? MOVE LEFT
    alignItems: "center",
    gap: -10,
    paddingLeft: 10   // ? PUSH FROM LEFT EDGE (adjust if needed)
}}>

                        

                        {hasImage12 && (
                            <View style={{ width: 120, height: 80, justifyContent: "center", alignItems: "center" }}>
                                <Image
                                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                                    src={props.getValue("image12") ? resolveImageSrc(props.getValue("image12"), getImage("image12")) : getImage("image12")}
                                />
                            </View>
                        )}

                        {hasImage13 && (
                            <View style={{ width: 120, height: 80, justifyContent: "center", alignItems: "center" }}>
                                <Image
                                    style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                                    src={props.getValue("image13") ? resolveImageSrc(props.getValue("image13"), getImage("image13")) : getImage("image13")}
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

    const imagePageValues = ["image5", "image6"].map(k => props.getValue(k));

    const [, setPrefetchTick] = React.useState(0);

    React.useEffect(() => {
        const urls = imagePageValues
            .map(buildImageUrl)
            .filter(Boolean);

        let active = true;
        Promise.all(urls.map(prefetchImage)).then(() => {
            if (active) setPrefetchTick(t => t + 1);
        });

        return () => { active = false; };
    }, imagePageValues);
    return (
  <View
    style={{
      height: "100%",
      width: "100%",
      position: "relative"
    }}
  >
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
<Text style={{
  margin: 3,
  fontSize: 10,
  width: "100%",
  textAlign: "center",
}}>
  {props.getValue("Application Image Title") || "APPLICATION IMAGE"}
</Text>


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
          ? resolveImageSrc(props.getValue("image5"), getImage("image5"))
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
                                backgroundColor: Colors.Grey,
                                flexDirection: "row",
                                paddingHorizontal: 4,
                                justifyContent: "flex-end"
                            }}>
                                   <View
  style={{
    margin: -1,
    backgroundColor: Colors.Grey,
    width: "100%",
    height: 42,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  {(() => {
    const ref = props.getValue("Reference") || "";
    const match = ref.match(/^([^(]+)(\(.*\))$/);

    if (match) {
      return (
        <>
          {/* Fixture always center */}
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              marginTop: -0.2,
            }}
          >
            {match[1]}
          </Text>

          {/* Option below */}
          <Text
            style={{
              position: "absolute",
              bottom: -1,
              fontSize: 7,
              textAlign: "center",
            }}
          >
            {match[2]}
          </Text>
        </>
      );
    }

    return (
      <Text
        style={{
          fontSize: 16,
          textAlign: "center",
        }}
      >
        {ref}
      </Text>
    );
  })()}
</View>
                            </View>
                        </View>
                    </View>
                    <View style={{width: "100%", height: 1, backgroundColor: Colors.Grey}}/>

                 {/* Show the title only if user added one */}
<Text style={{
  margin: 3,
  fontSize: 10,
  width: "100%",
  textAlign: "center",
}}>
    {props.getValue("MANUFACTURER MOUNTING INSTRUCTIONS") || "MANUFACTURER MOUNTING INSTRUCTIONS"}
</Text>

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
          ? resolveImageSrc(props.getValue("image6"), getImage("image6"))
          : getImage("image6")
      }
    />
  </View>
)}                 
   

                </View>
            </View>
            <View
  fixed
  style={{
    position: "absolute",
    bottom: 1,
    left: 0,
    right: 0,
    flexDirection: "row",
    width: "100%",
    padding: 0
  }}
>

                <View style={{flex: 1, justifyContent: "flex-end", marginRight: "-23px"}}>
                    <Text style={{fontSize: 9, textAlign: "right"}}>
                        {(() => {
                            const dateObj = new Date(props.projectDate || new Date());
                            const dd = String(dateObj.getDate()).padStart(2, "0");
                            const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
                            const yy = String(dateObj.getFullYear()).slice(-2);
                            const revision = props.revision || "";
                            const projectInitial = props.project
  ? props.project
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2) // first 2 words only
      .map(word => word.charAt(0))
      .join("")
      .toUpperCase()
  : "-";

const locationInitial = props.location
  ? props.location.trim().charAt(0).toUpperCase()
  : "";

const projectCode = `${projectInitial}${locationInitial}`;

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

                            return `${yy}${mm}${dd}${revision}${projectCode}_${areaShort}_${stage}_${areaCode}`;
                        })()}
                    </Text>
                </View>
                <View style={{ width: 50 }}>
                    <Text style={{
                        fontSize: 7,
                        textAlign: "right",
                        marginBottom: "4px"
                    }}>{`Page ${props.pageNumber}/${props.totalPages}`}</Text>
                    <Image style={{ width: 26, height: 26, marginLeft: 24 }} src={Images.dmSmall} source={Images.dmSmall} />
                </View>
            </View>
        </View>
    );
}

// Create Document Component
export const MyDocument = (props) => {
    const pdfType = localStorage.getItem("pdfType");
const controlData = JSON.parse(localStorage.getItem("pdfData") || "{}");
const controlCode = generateControlCode(controlData);
const grandTotalLoad = (controlData.rows || []).reduce((sum, row) => {
  return sum + (parseFloat(row.total) || 0);
}, 0);
const timingColors: any = {
  A: "#FBE2CF",
  B: "#B1DCE6",
  C: "#C4D3A1",
  D: "#B3A3C9",
};
 const hasOnTiming = (controlData.rows || []).some(
  (row) => row.OnTiming && row.OnTiming !== ""
);
const isOutdoor =
  controlData.areaType === "Outdoor";

    const selectedFixtures = getSelectedFixtures();
    let selectedFixtureCount = 0;
    const selectedAreas = [];
    const showAllFixtures = Object.keys(selectedFixtures).length === 0;
    const selectedArea = localStorage.getItem("selectedArea");
    console.log("Selected Area:", selectedArea);
console.log("Areas Data:", props.getValue("areas"));

    if (pdfType !== "control") {
        const areasToProcess = selectedArea
    ? [selectedArea]
    : props.getValue("areas")?.keys || [];

areasToProcess.forEach(areaName => {
            const areaFixtures = props.getValue("areas").values[areaName].fixtures.keys;
            let selectedInArea = [];

            if (showAllFixtures) {
                selectedInArea = areaFixtures;
            } else {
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
    }

    const totalPages = (selectedFixtureCount * 2) + 1;
    const allImageUrls = selectedAreas.flatMap(area =>
        area.fixtures.flatMap(reference => {
            const fixtureData = props.getValue("areas").values[area.name].fixtures.values[reference];
            return [
                "image1", "image2", "image3", "image4", "image5", "image6",
                "image7", "image8", "image9", "image10", "image11", "image12",
                "image13", "image14", "image15"
            ]
                .map(key => buildImageUrl(fixtureData[key]))
                .filter(Boolean);
        })
    );
    const [, setAssetsTick] = React.useState(0);
    const assetsReady = pdfType === "control" || allImageUrls.every(url => imageBlobCache.has(url));

    React.useEffect(() => {
        if (pdfType === "control" || allImageUrls.length === 0 || assetsReady) {
            return;
        }

        allImageUrls.forEach(prefetchImage);

        const timer = window.setInterval(() => {
            if (allImageUrls.every(url => imageBlobCache.has(url))) {
                setAssetsTick(t => t + 1);
            }
        }, 150);

        return () => {
            window.clearInterval(timer);
        };
    }, [pdfType, assetsReady, allImageUrls.join("|")]);

  if (pdfType === "control" && controlData && controlData.rows) {
  return (
    <PDFViewer style={styles.PDFViewer} showToolbar={true}>
      <Document>

        {/* ? FIRST PAGE (HEADER ONLY) */}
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
                  color: "#565656",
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
<View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 25, // FULL SECTION DOWN
  }}
>

  {/* LEFT SIDE PROJECT */}
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: -5,
      marginLeft: 18,
      height: 25,
      marginTop: 10,
    }}
  >
    <Text>

      <Text
        style={{
          fontSize: 12,
        }}
      >
        PROJECT :
      </Text>

      <Text
        style={{
          fontSize: 14,
          fontWeight: 600
        }}
      >
        {" "}
        {(controlData.projectName || controlData.project || "").toUpperCase()}
        {" "}
        {(controlData.location || "").toUpperCase()}
      </Text>

    </Text>
  </View>

  {/* DWG TITLE */}
  <Text
    style={{
      width: "45%",
      fontSize: 14,
      textAlign: "center",
      paddingLeft: 50,
      marginTop: 15
    }}
  >
    {"dwg.ref"}
  </Text>

</View>

<View style={styles.blackDivider} />

{/* AREA + DWG VALUES */}
<View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    minHeight: 140,
    marginTop: 20
  }}
>

  {/* LEFT SIDE */}
  <View
    style={{
      width: "55%",
      marginLeft: 40.5,
      marginTop: -22
    }}
  >

    <Text style={{ marginTop: 1 }}>

      <Text
        style={{
          fontSize: 12,
        }}
      >
        AREA :
      </Text>

      <Text
        style={{
          fontSize: 12,
          fontWeight: 700
        }}
      >
        {" "}
        {(controlData.area || "").toUpperCase()}
      </Text>

    </Text>

    <Text
      style={{
        fontSize: 10,
        marginTop: -1,
        marginLeft: 42,
      }}
    >
      {controlData.revision
        ? `(Revision ${controlData.revision})`
        : "(Revision -)"}
    </Text>

  </View>

  {/* RIGHT SIDE DWG VALUES */}
  <View
    style={{
      width: "50%",
      alignItems: "center",
      justifyContent: "flex-start",
      marginTop: -20
    }}
  >

    <Text
      style={{
        fontSize: 12,
        textAlign: "center",
        width: "100%",
        flexWrap: "wrap",
        lineHeight: 1.5
      }}
    >
      {(controlData.dwgRef || "").replace(/\n/g, " ")}
    </Text>

  </View>

</View>

{/* BOTTOM CODE */}
<View
  style={{
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: "center"
  }}
>
  <Text style={{ fontSize: 10, fontWeight: 700 }}>
    {controlCode}
  </Text>
</View>
<View style={{
  position: "absolute",
  bottom: 40,
  right: 20,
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
        </Page>
        

        {/* ? SECOND PAGE */}
<Page size="A4" orientation="landscape" style={{ padding: 20, paddingBottom: 40 }}>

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

  {/* ? ADD THIS BLOCK (CSCH FIXED POSITION) */}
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
  {/* ? HEADER (REPEATS EVERY PAGE) */}
<View
  fixed
  style={{
    flexDirection: "row",
    marginTop: -40
  }}
>
  {[
  "Domain",
  "Control Group",
  "Elec. Circuit",
  "Fixture Ref. Code",
  "Fixture Qty",
  "Units",
  "Sys. Wattage",
  "Total Load (W)",
  "Control Type",
  "No. of Drivers",
  "Driver Wattage",
  "Area",
  ...(isOutdoor ? ["On Timing"] : [])
].map((h, i) => (
    <View
  key={i}
  style={{
    width: i === 11 ? 160 : 95,
    height: 160,
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 80
      }}
    >
      <Text
        style={{
          fontSize: 10,
          transform: "rotate(-90deg)",
          width: 120,
          textAlign: "left",
        }}
      >
        {h}
      </Text>
    </View>
  ))}
</View>

{/* ? GREY BAR */}
<View
  fixed
  style={{
    width: "100%",
    height: 5,
    backgroundColor: "#bfbfbf",
    marginTop: -20
  }}
/>
{/* ? TABLE ROWS */}
<View>
  {(controlData.rows || []).map((row, i) => (
  <View
    key={i}
    wrap={false}
    style={{
      flexDirection: "row",
      borderBottom: "1px solid #9e9e9e",   // ? thin grey line like image
      paddingVertical: 6,                  // ? spacing like image
      alignItems: "center",
    }}
  >
    
    {[
  row.domain,
  row.controlGroup,
  row.circuit,
  row.fixture,
  row.qty,
  row.units,
  row.watt,
  row.total,
  row.controlType,
  row.drivers,
  row.driverWatt,
  row.area,
  ...(isOutdoor ? [row.OnTiming] : [])
].map((cell, j) => (
   <View
  key={j}
  style={{
    width: j === 11 ? 160 : 95,
    height: 28,
      justifyContent: "center",
      alignItems: "center",

      // ? COLOR ONLY FOR ON TIMING COLUMN
      backgroundColor:
  isOutdoor && j === 12
    ? timingColors[row.OnTiming] || "transparent"
    : "transparent",
    }}
  >
    <Text
  style={{
    fontSize: 8,
    textAlign: "center",
    width: "100%",
  }}
>
  {cell || ""}
</Text>
  </View>
))}
  </View>
))}
</View>
{/* ? TOTAL LOAD ROW */}
<View
  style={{
    flexDirection: "row",
    marginTop: -6,
    paddingTop: 4,
    paddingBottom: -4,                 // ? spacing
    borderBottom: "1px solid #bfbfbf", // ? GREY DIVIDER
    alignItems: "center",
  }}
>
  {Array(13).fill("").map((_, j) => (
    <View
      key={j}
      style={{
        width: 95,
        height: 28,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* TOTAL LOAD TEXT */}
{j === 6 && (
  <Text style={{ fontSize: 10, fontWeight: 700 }}>
    TOTAL LOAD
  </Text>
)}

{/* TOTAL VALUE */}
{j === 7 && (
  <Text
    style={{
      fontSize: 10,
      fontWeight: 700,
      color: isOutdoor ? "#ff0000" : "#000000",
    }}
  >
    {grandTotalLoad}
  </Text>
)}


{/* UNIT */}
{j === 8 && isOutdoor && (
  <Text
    style={{
      fontSize: 10,
      color: "#000",
    }}
  >
    W
  </Text>
)}
    </View>
  ))}
</View>
 {!isOutdoor && (
  <View style={{ marginTop: 6, paddingLeft: 10 }}>

    <Text style={{ fontSize: 8 }}>
      * Please read general notes at the end of control schedule
    </Text>

    <Text style={{ fontSize: 8, marginTop: 2 }}>
      * Electrical circuit "X" to be decided by electrical consultant / supplier / control supplier - shop drawings to be submitted
    </Text>

  </View>
)}
 <View
  fixed
  style={{
    position: "absolute",
    bottom: 10,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  }}
>

  {/* LEFT SIDE EMPTY */}
  <View />

  {/* RIGHT SIDE */}
  <View style={{ alignItems: "flex-end" }}>

    {/* PAGE NUMBER */}
    <Text
      style={{ fontSize: 8, marginBottom: 2 }}
      render={({ pageNumber, totalPages }) =>
        `Page ${pageNumber} / ${totalPages}`
      }
    />

    {/* CODE + LOGO */}
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontSize: 10, marginRight: 1,marginBottom: -10 }}>
        {controlCode}
      </Text>

      <Image
        src={Images.dmSmall}
        style={{ width: 22, height: 22 }}
      />
    </View>

  </View>
</View>
</Page>
 {isOutdoor && hasOnTiming && (
  <Page size="A4" orientation="landscape" style={{ padding: 20 }}>

    {/* TOP HEADER (ADD THIS) */}
<View style={{ marginTop: 10 }}>

  {/* LINE */}
  

  {/* ROW 1 */}
  <View style={{
    flexDirection: "row",
    justifyContent: "center",
    marginTop: -13
  }}>
    <Text style={{ fontSize: 10 }}>
      Total Area Considered (approximately)
    </Text>
    <Text style={{ fontSize: 10, marginLeft: 40 }}>
      sq.ft
    </Text>
  </View>
  
   <View style={{
    width: "100%",
    height: 1,
    backgroundColor: "#bfbfbf"
  }}/>

  {/* ROW 2 */}
  <View style={{
  flexDirection: "row",
  width: "100%",
  marginTop: 4,
  position: "relative"
}}>

  <Text style={{
    fontSize: 10,
    position: "absolute",
    left: 420
  }}>
    LPD
  </Text>
  <Text style={{
    fontSize: 10,
    position: "absolute",
      width: "100%",
    left: 495
  }}>
    W/sq.ft (approx)
  </Text>

</View>

</View>

    {/* TOP GREY LINE */}
    <View style={{
      width: "100%",
      height: 1,
      backgroundColor: "#bfbfbf",
      marginTop: 10
    }}/>

    {/* NOTES */}
    <View style={{ marginTop: 6 }}>
      <Text style={{ fontSize: 8 }}>
        *Please read general note at the end of control schedule
      </Text>

      <Text style={{ fontSize: 8, marginTop: 2 }}>
        *Electrical circuit "X" to be decided by electrical consultant / supplier / control supplier - shop drawings to be submitted
      </Text>
    </View>

    {/* TITLE */}
    <Text style={{
      fontSize: 10,
      marginTop: 12,
      fontWeight: 700
    }}>
      Astronomical Time Clock Required:
    </Text>

    {/* FIRST ROW */}
   <View style={{
  flexDirection: "row",
  justifyContent: "flex-start",
  gap: 80,
  width: "100%",
  marginTop: 10
}}>

  {/* A */}
  {controlData.rows.some(r => r.OnTiming === "A") ? (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View style={{ width: 40, height: 20, backgroundColor: "#FBE2CF" }} />
      <Text style={{ fontSize: 8, marginLeft: 6 }}>
        FROM DUSK TO MID NIGHT
      </Text>
    </View>
  ) : (
    <View />
  )}

  {/* C */}
  {controlData.rows.some(r => r.OnTiming === "C") && (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View style={{ width: 40, height: 20, backgroundColor: "#C4D3A1" }} />
      <Text style={{ fontSize: 8, marginLeft: 6 }}>
        FROM DUSK TO 11PM
      </Text>
    </View>
  )}

</View>
    {/* SECOND ROW */}
   <View style={{
  flexDirection: "row",
  justifyContent: "flex-start",
  gap: 80,
  width: "100%",
  marginTop: 10
}}>

  {/* B */}
  {controlData.rows.some(r => r.OnTiming === "B") ? (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View style={{ width: 40, height: 20, backgroundColor: "#B1DCE6" }} />
      <Text style={{ fontSize: 8, marginLeft: 6 }}>
        FROM TO
      </Text>
    </View>
  ) : (
    <View />   // ? EMPTY SPACE HOLDER
  )}

  {/* D */}
  {controlData.rows.some(r => r.OnTiming === "D") && (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <View style={{ width: 40, height: 20, backgroundColor: "#B3A3C9",marginLeft:68 }} />
      <Text style={{ fontSize: 8, marginLeft: 5 }}>
        FROM TO
      </Text>
    </View>
  )}

</View>
    <View
  fixed
  style={{
    position: "absolute",
    bottom: 10,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  }}
>

  {/* LEFT EMPTY */}
  <View />

  {/* RIGHT SIDE */}
  <View style={{ alignItems: "flex-end" }}>

    {/* PAGE NUMBER */}
    <Text
      style={{ fontSize: 8, marginBottom: 2 }}
      render={({ pageNumber, totalPages }) =>
        `Page ${pageNumber} / ${totalPages}`
      }
    />

    {/* CODE + LOGO */}
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontSize: 10, marginRight: 1,marginBottom: -10 }}>
        {controlCode}
      </Text>

      <Image
        src={Images.dmSmall}
        style={{ width: 22, height: 22 }}
      />
    </View>

  </View>
</View>
  </Page>
)}
    {isOutdoor ? (

<Page size="A4" orientation="landscape" style={{ padding: 25 }}>

  {/* ================= GENERAL NOTES ================= */}
  <Text style={{ fontSize: 11, fontWeight: 700 }}>
    GENERAL NOTES
  </Text>

 <View style={{ marginTop: 6, paddingLeft: 10 }}>

  {[
    "The CONTROL SCHEDULE document gives group of light fittings to be controlled together. The Electrical Engineer shall be responsible for actual circuiting / installation drawings indicating DB panels required and size of wirings to be used.",
    "Given below is an explanation of the terminology used in this document. We have considered the following losses for different lamp types; however the electrical consultant / control specialist to consider exact derating factor as required."
  ].map((note, i) => (

    <View key={i} style={{ flexDirection: "row", marginTop: 3 }}>
      
      {/* NUMBER */}
      <Text style={{ width: 15, fontSize: 8 }}>
        {i + 1}.
      </Text>

      {/* TEXT */}
      <Text style={{ fontSize: 8, flex: 1, lineHeight: 1.4 }}>
        {note}
      </Text>

    </View>

  ))}

</View>


  {/* ================= TABLE WRAPPER ================= */}
  <View style={{
    width: "55%",
    marginLeft: 30,
    marginTop: 10
  }}>

    {/* TITLE */}
    <View style={{
      border: "1px solid #bfbfbf",
      padding: 4,
      alignItems: "center"
    }}>
      <Text style={{ fontSize: 10, letterSpacing: 4 }}>
        C O N T R O L   T Y P E S
      </Text>
    </View>

    {/* COMMON STYLES */}
    {(() => {

      const row = {
        flexDirection: "row",
        borderBottom: "1px solid #bfbfbf",
      };

      const col1 = {
        width: 25,
        fontSize: 8,
        textAlign: "center",
        borderRight: "1px solid #bfbfbf",
        padding: 3,
      };

      const col2 = {
        width: 60,
        fontSize: 8,
        fontWeight: 700,
        borderRight: "1px solid #bfbfbf",
        padding: 3,
      };

      const col3 = {
        flex: 1,
        fontSize: 8,
        padding: 3,
      };

      return (
        <>

          {/* ================= TYPE 1 (FULL BLUE) ================= */}
          <View style={{ border: "1px solid #bfbfbf", marginTop: 6 }}>

  {/* HEADER (BLUE) */}
  <View style={{
    backgroundColor: "#b7c3cf",
    padding: 4,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 9, fontWeight: 700 }}>
      TYPE 1 - CIRCUITS POWERED BY MCB (220V)
    </Text>
  </View>

  {/* SUBTEXT (WHITE) */}
  <View style={{
    backgroundColor: "#ffffff",
    padding: 3,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 8 }}>
      (not to be considered for lighting control system)
    </Text>
  </View>

  {/* ROWS (LIGHT BLUE) */}
  {[
    ["1", "LS", "LOCAL SWITCH"],
    ["2", "LD", "LOCAL DIMMING"],
    ["3", "NSW", "SWITCHED AT NORMAL DB"],
    ["4", "WL", "WIRELESS CONTROL (Bluetooth / WiFi / RF others)"],
  ].map((r, i) => (
    <View
      key={i}
      style={{
        flexDirection: "row",
        backgroundColor: "#d6e0ea",   // ?? LIGHT BLUE ROW
        borderBottom: "1px solid #bfbfbf"
      }}
    >
      <Text style={col1}>{r[0]}</Text>
      <Text style={col2}>{r[1]}</Text>
      <Text style={col3}>{r[2]}</Text>
    </View>
  ))}

</View>

          {/* ================= TYPE 2 (FULL GREEN) ================= */}
          <View style={{ border: "1px solid #bfbfbf", marginTop: 6 }}>

  {/* MAIN HEADER (GREEN) */}
  <View style={{
    backgroundColor: "#c4d0be",
    padding: 4,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 9, fontWeight: 700 }}>
      TYPE 2 - CIRCUITS POWERED BY MCB VIA INTELLIGENT SWITCHING MODULES (220V)
    </Text>
  </View>

  {/* ================= TYPE 2A ================= */}
  <View style={{
    backgroundColor: "#ffffff",
    padding: 3,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 8 }}>
      TYPE 2A - No control wiring required
    </Text>
  </View>

  {[
    ["1", "SW", "SWITCHED"],
    ["2", "PD", "PHASE CUT DIMMING / MAINS DIMMING (MD)"],
  ].map((r, i) => (
    <View key={i} style={{
      flexDirection: "row",
      backgroundColor: "#dfe8d9",   // ?? light green rows
      borderBottom: "1px solid #bfbfbf"
    }}>
      <Text style={col1}>{r[0]}</Text>
      <Text style={col2}>{r[1]}</Text>
      <Text style={col3}>{r[2]}</Text>
    </View>
  ))}

  {/* ================= TYPE 2B ================= */}
  <View style={{
    backgroundColor: "#ffffff",
    padding: 3,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 8 }}>
      TYPE 2B - Extra 2core 1sq.mm wire required for control
    </Text>
  </View>

  {[
    ["1", "AD", "ANALOGUE DIMMING"],
    ["2", "SPL", "SPECIAL"],
  ].map((r, i) => (
    <View key={i} style={{
      flexDirection: "row",
      backgroundColor: "#dfe8d9",
      borderBottom: "1px solid #bfbfbf"
    }}>
      <Text style={col1}>{r[0]}</Text>
      <Text style={col2}>{r[1]}</Text>
      <Text style={col3}>{r[2]}</Text>
    </View>
  ))}

  {/* ================= TYPE 2C ================= */}
  <View style={{
    backgroundColor: "#ffffff",
    padding: 3,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 8 }}>
      TYPE 2C - CAT 5 / CAT 6 / 4core shielded wire required for control
    </Text>
  </View>

  <View style={{
    flexDirection: "row",
    backgroundColor: "#dfe8d9",
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={col1}>1</Text>
    <Text style={col2}>DMX</Text>
    <Text style={col3}>DMX CONTROL/SPECIAL</Text>
  </View>

  {/* ================= TYPE 2D ================= */}
  <View style={{
    backgroundColor: "#ffffff",
    padding: 3,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 8 }}>
      TYPE 2D - 2core 1/1.5sq.mm wire required (recommended upto 55 drivers on each DALI loop)
    </Text>
  </View>

  <View style={{
    flexDirection: "row",
    backgroundColor: "#dfe8d9",
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={col1}>1</Text>
    <Text style={col2}>DALI</Text>
    <Text style={col3}>
      DIGITAL ADDRESSABLE LIGHTING INTERFACE
    </Text>
  </View>

</View>

          {/* ================= TYPE 3 (GREY) ================= */}
         <View style={{ border: "1px solid #bfbfbf", marginTop: 6 }}>

  {/* HEADER (GREY) */}
  <View style={{
    backgroundColor: "#dddddd",
    padding: 4,
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={{ fontSize: 9, fontWeight: 700 }}>
      TYPE 3 - CIRCUITS POWERED BY POE SWITCHES (LV)
    </Text>
  </View>

  {/* ROW (SAME GREY) */}
  <View style={{
    flexDirection: "row",
    backgroundColor: "#dddddd",   // ?? SAME AS HEADER
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={col1}>1</Text>
    <Text style={col2}>POE</Text>
    <Text style={col3}>
      ETHERNET / WIRE SPECIFIED BY MANUFACTURER
    </Text>
  </View>

</View>
          {/* ================= FOOT (PEACH) ================= */}
          <View style={{ border: "1px solid #bfbfbf", marginTop: 6 }}>

  {/* ROW 1 */}
  <View style={{
    flexDirection: "row",
    backgroundColor: "#e6c7b2",   // ?? exact peach
    borderBottom: "1px solid #bfbfbf"
  }}>
    <Text style={col1}></Text>   {/* empty column like image */}
    <Text style={col2}>e</Text>
    <Text style={col3}>EMERGENCY CIRCUIT</Text>
  </View>

  {/* ROW 2 */}
  <View style={{
    flexDirection: "row",
    backgroundColor: "#e6c7b2",
  }}>
    <Text style={col1}></Text>
    <Text style={col2}>t</Text>
    <Text style={col3}>TIME BASED CIRCUIT</Text>
  </View>

</View>

        </>
      );
    })()}

  </View>
   <View style={{ marginTop: 6, paddingLeft: 10 }}>

  {[
    { no: "3.", text: "Control system shall be be provide with astronominomic time clock." },
    { no: "4.", text: "AV interface device as required. verify interface requirements with AV contractor as required." },
    { no: "5.", text: "Dimmer racks shall be provided with minimum 5% spare dimmer modules." }
  ].map((item, i) => (

    <View key={i} style={{ flexDirection: "row", marginTop: 4 }}>
      
      {/* NUMBER */}
      <Text style={{ width: 20, fontSize: 9 }}>
        {item.no}
      </Text>

      {/* TEXT */}
      <Text style={{ fontSize: 9, flex: 1, lineHeight: 1.4 }}>
        {item.text}
      </Text>

    </View>

  ))}

</View>
 <View
  fixed
  style={{
    position: "absolute",
    bottom: 10,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  }}
>

  {/* LEFT EMPTY */}
  <View />

  {/* RIGHT SIDE */}
  <View style={{ alignItems: "flex-end" }}>

    {/* PAGE NUMBER */}
    <Text
      style={{ fontSize: 8, marginBottom: 2 }}
      render={({ pageNumber, totalPages }) =>
        `Page ${pageNumber} / ${totalPages}`
      }
    />

    {/* CODE + LOGO */}
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontSize: 10, marginRight: 1,marginBottom: -10 }}>
        {controlCode}
      </Text>

      <Image
        src={Images.dmSmall}
        style={{ width: 22, height: 22 }}
      />
    </View>

  </View>
</View>
</Page>

) : (

<Page size="A4" orientation="landscape" style={{ padding: 25 }}>

  <Text style={{ fontSize: 11, fontWeight: 700,marginLeft: 50 }}>
    GENERAL NOTES
  </Text>

  <View style={{ flexDirection: "row", marginLeft: 60 }}>
    <Text style={{ width: 20, fontSize: 8 }}>1</Text>
    <Text style={{ fontSize: 8, width: 820 }}>
      The CONTROL SCHEDULE document gives groups of light fittings to be controlled together.  The Electrical Engineer shall be responsible for actual circuiting / installation drawings 
indicating DB panels required and sizes of wirings to be used.
    </Text>
  </View>
  {/* NOTE 2 */}
  <View
    style={{
      flexDirection: "row",
      marginLeft: 60,
      marginTop: 3,
    }}
  >
    <Text style={{ width: 20, fontSize: 8 }}>2</Text>
    <Text style={{ fontSize: 8, width: 820 }}>
      Given below is an explanation of the terminology used in this document we have considered the following losses for different lamp types,however the electrical consultant / control specialist 
to consider exact derating factor as required.
    </Text>
  </View>
  {/* CONTROL TYPES TABLE */}
<View
  style={{
    width: 360,
    marginLeft: 40,
    marginTop: 8,
    marginBottom: 8,
  }}
>
  

 <View
  style={{
    width: 300,
    marginLeft: 40,
    marginTop: -4,
    marginBottom: 4,
  }}
>
  <View
    style={{
      border: "1px solid #B5B5B5",
      height: 18,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Text
      style={{
        fontSize: 8,
        fontWeight: 700,
        letterSpacing: 3,
      }}
    >
      CONTROL TYPES
    </Text>
  </View>

  <View style={{ border: "1px solid #B5B5B5", marginTop: -1 }}>
    <Text
      style={{
        fontSize: 8,
        fontWeight: 700,
        padding: 4,
      }}
    >
      TYPE I - CIRCUITS POWERED BY A NORMAL DB
    </Text>

    <Text
      style={{
        fontSize: 7,
        padding: 3,
        borderTop: "1px solid #B5B5B5",
      }}
    >
      (not to be considered for lighting control system)
    </Text>

    <TableRow no="1" code="LS" desc="LOCAL SWITCH" />
    <TableRow no="2" code="LD" desc="LOCAL DIMMING" />
    <TableRow no="3" code="NSW" desc="SWITCHED AT NORMAL DB" />
  </View>

  <View style={{ border: "1px solid #B5B5B5", marginTop: 4 }}>
    <View
      style={{
        height: 24,
        justifyContent: "center",
        paddingLeft: 4,
        borderBottom: "1px solid #B5B5B5",
      }}
    >
      <Text
        style={{
          fontSize: 8,
          fontWeight: 700,
        }}
      >
        TYPE II - CIRCUITS POWERED BY AN INTELLIGENT DB
      </Text>
    </View>

    <Text
      style={{
        fontSize: 8,
        padding: 4,
        borderBottom: "1px solid #B5B5B5",
      }}
    >
      TYPE II a - No control wiring required
    </Text>

    <TableRow no="1" code="SW" desc="SWITCHED" />
    <TableRow
      no="2"
      code="PD"
      desc="PHASE CUT DIMMING / MAINS DIMMING (MD)"
    />

    <Text
      style={{
        fontSize: 8,
        padding: 4,
        borderBottom: "1px solid #B5B5B5",
      }}
    >
      TYPE II b - Extra 2core 1sq.mm wire required for control
    </Text>

    <TableRow no="1" code="AD" desc="ANALOGUE DIMMING" />
    <TableRow no="2" code="SPL" desc="SPECIAL" />

    <Text
      style={{
        fontSize: 8,
        padding: 4,
        borderBottom: "1px solid #B5B5B5",
      }}
    >
      TYPE II c - Extra 4core shielded wire required for control
    </Text>

    <TableRow no="1" code="DMX" desc="DMX CONTROL/SPECIAL" />

    <Text
      style={{
        fontSize: 8,
        padding: 4,
        borderBottom: "1px solid #B5B5B5",
      }}
    >
      TYPE II d - Extra 2 core 1sq.mm wire required to loop the drivers
      (max. 64 drivers in each loop)
    </Text>

    <Text
      style={{
        fontSize: 8,
        padding: 4,
        borderBottom: "1px solid #B5B5B5",
      }}
    >
      Suggested to use 5 wires for looping of drivers on single control
      group
    </Text>

    <TableRow
      no="1"
      code="DALI"
      desc="DIGITAL ADDRESSABLE LIGHTING INTERFACE"
    />
  </View>

  <View
    style={{
      border: "1px solid #B5B5B5",
      marginTop: 4,
    }}
  >
    <TableRow no="" code="e" desc="EMERGENCY CIRCUIT" />
    <TableRow no="" code="t" desc="TIME BASED CIRCUIT" />
  </View>
</View>
  
 
</View>
 {/* NOTE 3 */}
 <View style={{ marginTop: -10 }}>
  <View style={{ flexDirection: "row", marginLeft: 60 }}>
    <Text style={{ width: 20, fontSize: 8 }}>3</Text>
    <Text style={{ fontSize: 8 }}>
      Control System shall be provided with astronomic time clock.
    </Text>
  </View>
  </View>
{/* NOTE 4 */}
  <View style={{ flexDirection: "row", marginLeft: 60, marginTop: 4 }}>
    <Text style={{ width: 20, fontSize: 8 }}>4</Text>
    <Text style={{ fontSize: 8 }}>
       AV interface device as required.  Verify interface requirements with AV contractor as required.
    </Text>
  </View>
  {/* NOTE 5 */}
  <View style={{ flexDirection: "row", marginLeft: 60, marginTop: 4 }}>
    <Text style={{ width: 20, fontSize: 8 }}>5</Text>
    <Text style={{ fontSize: 8 }}>
      Dimmer racks shall be provided with minimum 5% spare dimmer modules.
    </Text>
  </View>
  {/* NOTE 6 */}
  <View style={{ flexDirection: "row", marginLeft: 60, marginTop: 4 }}>
    <Text style={{ width: 20, fontSize: 8 }}>6</Text>
    <Text style={{ fontSize: 8 }}>
      Dimmer rack dimensions will vary from manufacturer to manufacturer.  Provide minimum 300mm clear zone all around dimmer rack for trunking / ventilation as required. 
Control system shall be capable of being set-up by portable lap-top computer, for programming of preset lighting levels, time clock functions, off-line storage of system disks, etc.  System 
    </Text>
  </View>
  {/* NOTE 7 */}
  <View style={{ flexDirection: "row", marginLeft: 60, marginTop: 4 }}>
    <Text style={{ width: 20, fontSize: 8 }}>7</Text>
    <Text style={{ fontSize: 8, width: 850 }}>
      shall utilize MS Windows based software as required as per the control schedule. Control system manufacturers shall ensure that their respective dimmer modules are derated for loads as 
required.  
    </Text>
  </View>
  {/* NOTE 8 */}
  <View style={{ flexDirection: "row", marginLeft: 60, marginTop: 4 }}>
    <Text style={{ width: 20, fontSize: 8 }}>8</Text>
    <Text style={{ fontSize: 8 }}>
      Compatibility of the ballasts, transformers, drivers  and control system to be checked by the controls system supplier /  installer.
    </Text>
  </View>
  {/* NOTE 9 */}
  <View style={{ flexDirection: "row", marginLeft: 60, marginTop: 4 }}>
    <Text style={{ width: 20, fontSize: 8 }}>9</Text>
    <Text style={{ fontSize: 8, width: 850 }}>
      If total load per circuit exceeds more than 300 W consultant/designer. However, if required circuit may be broken into smaller electrical circuits as per electrical consultant / designer. 
However as per control schedule or lighting design requirement these circuits must be treated as single control circuit group.
    </Text>
  </View>
{/* LEFT EMPTY */}
  <View />

  {/* RIGHT SIDE */}
  <View style={{ alignItems: "flex-end" }}>

    {/* PAGE NUMBER */}
    <Text
      style={{ fontSize: 8, marginBottom: 2 }}
      render={({ pageNumber, totalPages }) =>
        `Page ${pageNumber} / ${totalPages}`
      }
    />

    {/* CODE + LOGO */}
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Text style={{ fontSize: 10, marginRight: 1,marginBottom: -10 }}>
        {controlCode}
      </Text>

      <Image
        src={Images.dmSmall}
        style={{ width: 22, height: 22 }}
      />
    </View>

  </View>
</Page>

)}
{isOutdoor && (
<Page size="A4" orientation="landscape" style={{ padding: 25 }}>
  {/* NOTES LIST */}
  <View style={{ marginTop: 10, paddingLeft: 20 }}>

  {[
    { no: "6.", text: "Dimmer rack dimensions will vary from manufacturer. Provide minimum 300mm clear zone all around dimmer rack for trunking / ventilation as required. Control system shall be capable of being set-up by poratble lap-top computer, for programming of preset lighting levels, time clock funstions, off-line storage of systems disks, etc. System" },
    { no: "7.", text: "Shall utilize MS Windows based software as required as per the control schedule. Control System manufactures shall ensures that their respective dimmer modules are derated for loads as required " },
    { no: "8.", text:"Compatibility of the ballasts, transformers, drivers and control system to be checked by the controls system supplier / installer"},
    { no: "9.", text: "If total load per circuit exceeds more than 300 W consultant/designer. However, if required circuit may be broken into smaller electrical circuits as per electrical conultant / designer . However as per control schedule or lighting design requirement these circuits must be treated as single control circuit group" },
    { no: "10.", text: "For luminaires assumed driver losses of 3W per driver / per fixture. Driver of suitable wattage to be as per fixture - assumed 1 driver per fixture." },
    { no: "11.", text: "Wherever DALI controllability is applicable, DALI 2 TYPE 8 control be provided." },
    { no: "12.", text: "All keypads / control panels on the same sub system to be interconnected on a daisy chain to the automation DB." },
    { no: "13.", text: "For linear LED profiles, assumed 1 driver every 5mtrs + losses upto 2W per mtr." },
    { no: "", text: "For wattages 1-10W/m assumed driver wattage of 75W." },
    { no: "", text: "For wattages 11-20W/m assumed driver wattage of 150W." },
    { no: "", text: "For wattages 21-30W/m assumed driver wattage of 200W." }
  ].map((item, i) => (

    <View key={i} style={{ flexDirection: "row", marginBottom: 4 }}>
      
      {/* NUMBER */}
      <Text style={{ width: 25, fontSize: 9 }}>
        {item.no}
      </Text>

      {/* TEXT */}
      <Text style={{ fontSize: 9, flex: 1, lineHeight: 1.4 }}>
        {item.text}
      </Text>

    </View>

  ))}

</View>
  {/* FOOTER (same as your other pages) */}
  <View
    fixed
    style={{
      position: "absolute",
      bottom: 10,
      left: 20,
      right: 20,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
    }}
  >
    <View />

    <View style={{ alignItems: "flex-end" }}>
      <Text
        style={{ fontSize: 8, marginBottom: 2 }}
        render={({ pageNumber, totalPages }) =>
          `Page ${pageNumber} / ${totalPages}`
        }
      />

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text style={{ fontSize: 10, marginRight: 1,marginBottom: -10 }}>
          {controlCode}
        </Text>

        <Image
          src={Images.dmSmall}
          style={{ width: 22, height: 22 }}
        />
      </View>
    </View>
  </View>

</Page>
)}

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

    return (
        <PDFViewer showToolbar={true} style={styles.PDFViewer}>
            <Document key={assetsReady ? "assets-ready" : "assets-loading"}>
                {!assetsReady ? (
                    <Page
                        size="A4"
                        orientation="landscape"
                        style={styles.page}
                        stage={props.getValue("stage")}
                    >
                        <View style={{
                            flex: 1,
                            justifyContent: "center",
                            alignItems: "center"
                        }}>
                            <Text style={{ fontSize: 14, color: "#666" }}>
                                Loading PDF assets...
                            </Text>
                        </View>
                    </Page>
                ) : (
                    <>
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
  <Text>

  <Text style={{ fontSize: 12, fontFamily: "Open Sans" }}>
    PROJECT :
  </Text>

   {(() => {
    const selectedArea =
        localStorage.getItem("selectedArea") ||
        props.getValue("areas")?.keys?.[0];

    const areaData =
        props.getValue("areas")?.values?.[selectedArea] || {};

    return (
        <Text
            style={{
                fontSize: 14,
                fontFamily: "Open Sans",
                fontWeight: 600
            }}
        >
            {" "}
            {(props.getValue("projectName") || "").toUpperCase()}
            {" "}
            {(areaData.location || "").toUpperCase()}
        </Text>
    );
})()}

</Text>
</View>


                        <Text style={{width: "45%", fontSize: 14, textAlign: "center", paddingLeft: 50,marginTop: 4 }}>{"dwg.ref"}</Text>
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
  <View style={{ width: "55%", marginLeft: 36.5 }}>
<Text style={{ marginTop: 1 }}>

  <Text
    style={{
      fontSize: 12,
      fontFamily: "Open Sans"
    }}
  >
    AREA :
  </Text>

  <Text
  style={{
    fontSize: 12,
    fontFamily: "Open Sans",
    fontWeight: 700
  }}
>
  {" "}
  {(
    localStorage.getItem("selectedArea") ||
    props.getValue("areas")?.keys?.[0] ||
    ""
  ).toUpperCase()}
</Text>

</Text>


   {(() => {
    const selectedArea =
        localStorage.getItem("selectedArea") ||
        props.getValue("areas")?.keys?.[0];

    const areaData =
        props.getValue("areas")?.values?.[selectedArea] || {};

    return (
        <Text style={{ fontSize: 10, marginTop: 1, marginLeft: 40 }}>
            {areaData.revision
                ? `(Revision ${areaData.revision})`
                : "(Revision -)"}
        </Text>
    );
})()}
  </View>

  {/* RIGHT SIDE ? DWG VALUES */}
  <View
  style={{
    width: "50%",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  {(() => {
    const selectedArea =
        localStorage.getItem("selectedArea") ||
        props.getValue("areas")?.keys?.[0];

    const areaData =
        props.getValue("areas")?.values?.[selectedArea] || {};

    return (
        <Text
            style={{
                fontSize: 12,
                textAlign: "center",
                width: "100%",
                flexWrap: "wrap",
            }}
        >
            {(areaData.dwgRef || "").replace(/\n/g, " ")}
        </Text>
    );
})()}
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
                               const selectedCoverArea =
    localStorage.getItem("selectedArea") ||
    props.getValue("areas")?.keys?.[0] ||
    "";

const areaData =
    props.getValue("areas")?.values?.[selectedCoverArea] || {};

const revision = areaData.revision || "";

const projectInitial = props.getValue("projectName")
    ? props.getValue("projectName")
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map(word => word.charAt(0))
          .join("")
          .toUpperCase()
    : "-";

const locationInitial = areaData.location
    ? areaData.location.trim().charAt(0).toUpperCase()
    : "";

const projectCode = `${projectInitial}${locationInitial}`;

const cleanArea = selectedCoverArea
    .split("(")[0]
    .trim()
    .toLowerCase();

const areaShort = cleanArea
    ? cleanArea.slice(0, 3).toUpperCase()
    : "---";

const areaCode = (() => {
    if (cleanArea === "interior") return "106";
    if (cleanArea === "cover") return "0";
    if (cleanArea === "facade") return "206";
    if (cleanArea === "landscape") return "306";
    if (cleanArea === "combined") return "406";
    if (cleanArea === "ext") return "5";
    return "-";
})();

const stage = areaData.stage || "S1";

return `${yy}${mm}${dd}${revision}${projectCode}_${areaShort}_${stage}_${areaCode}`;

                                return `${yy}${mm}${dd}${revision}${projectCode}_${areaShort}_${stage}_${areaCode}`;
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
                                            location={
        props.getValue("areas")
            ?.values?.[area.name]?.location || ""
    }
                                            area={area.name}
                                            pageNumber={pageIndex * 2 + 2} // +2 because cover is page 1
                                            totalPages={totalPages}
                                            dwg={props.getValue("dwgRef")}
                                            revision={
        props.getValue("areas")
            ?.values?.[area.name]?.revision || ""
    }
                                            stage={
        props.getValue("areas")
            ?.values?.[area.name]?.stage || ""
    }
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
                                            location={
        props.getValue("areas")
            ?.values?.[area.name]?.location || ""
    }
                                            pageNumber={pageIndex * 2 + 3} // +3 because cover is page 1
                                            totalPages={totalPages}
                                            dwg={props.getValue("dwgRef")}
                                            area={area.name}
                                             revision={
        props.getValue("areas")
            ?.values?.[area.name]?.revision || ""
    }
                                            stage={
        props.getValue("areas")
            ?.values?.[area.name]?.stage || ""
    }
                                            getValue={name => fixtureData[name]}
                                            projectDate={props.getValue("projectDate")}
                                        />
                                    </Page>
                                </React.Fragment>
                            );
                        });
                    })
                )}
                    </>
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
const generateControlCode = (data) => {
  const dateObj = new Date(data.date || new Date());

  const dd = String(dateObj.getDate()).padStart(2, "0");
  const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
  const yy = String(dateObj.getFullYear()).slice(-2);

  const revision = data.revision || "0";

  const projectInitial = (data.projectName || data.project || "")
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2) // first 2 words only
  .map(w => w.charAt(0))
  .join("")
  .toUpperCase();

const locationInitial = data.location
  ? data.location.trim().charAt(0).toUpperCase()
  : "";

const projectCode = `${projectInitial}${locationInitial}`;

  const cleanArea = (data.area || "")
    .split("(")[0]
    .trim()
    .toLowerCase();

  const areaShort = cleanArea.slice(0, 3).toUpperCase();

  const areaCode = (() => {
    if (cleanArea === "interior") return "106";
    if (cleanArea === "cover") return "0";
    if (cleanArea === "facade") return "206";
    if (cleanArea === "landscape") return "306";
    if (cleanArea === "combined") return "406";
    return "-";
  })();

  const stage = data.stage || "S1";

  return `${yy}${mm}${dd}${revision}${projectCode}_${areaShort}_${stage}_${areaCode}`;
};

