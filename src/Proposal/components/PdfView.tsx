// @ts-nocheck
import React, { useEffect, useState } from "react";
import {
  PDFViewer,
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";

function PDFView() {
  const [data, setData] = useState({
    pages: [],
    project: null,
    images: { heritage: [], commercial: [], retail: [] },
    selectedCategory: "",
  });

  useEffect(() => {
    const load = () => {
      const saved = JSON.parse(localStorage.getItem("wordDocumentLive") || "{}");
      if (saved) {
        // Ensure structure
        setData({
          pages: saved.pages || [],
          project: saved.project || null,
          images: saved.images || { heritage: [], commercial: [], retail: [] },
          selectedCategory: saved.selectedCategory || "",
        });
      }
    };

    load();
    window.addEventListener("word-update", load);
    return () => window.removeEventListener("word-update", load);
  }, []);

  const getPageLogo = (pageIndex) => (pageIndex === 0 ? "/logo.png" : "/dmlogo.png");

  const styles = StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 12,
      fontFamily: "Helvetica",
      backgroundColor: "#ffffff",
      color: "#000000",
      position: "relative",
    },
    coverTitle: {
      fontSize: 28,
      marginTop: 200,
      fontWeight: "bold",
      color: "#000",
    },
    subtitle: {
      fontSize: 16,
      marginTop: 8,
      color: "#000",
    },
    preparedFor: {
      position: "absolute",
      right: 40,
      bottom: 140,
      width: 200,
      fontSize: 10,
      textAlign: "right",
      color: "#000",
    },
    footerLeft: {
      position: "absolute",
      bottom: 30,
      left: 40,
      fontSize: 10,
      color: "#000",
    },
    footerRight: {
      position: "absolute",
      bottom: 30,
      right: 40,
      fontSize: 10,
      color: "#000",
      textAlign: "right",
    },
    bodyText: {
      marginTop: 120,
      fontSize: 12,
      lineHeight: 1.5,
      color: "#000",
    },
    pageLogo: {
      position: "absolute",
      top: 20,
      left: 20,
      width: 140,
    },
    tocTitle: {
      marginTop: 120,
      marginBottom: 18,
      fontSize: 18,
      fontWeight: "bold",
    },
    introTitle: {
      marginTop: 60,
      fontSize: 20,
      fontWeight: "bold",
      color: "#000",
    },
    introSubtitle: {
      marginTop: 8,
      fontSize: 14,
      fontWeight: "bold",
      color: "#000",
    },
    introPara: {
      marginTop: 8,
      fontSize: 12,
      color: "#000",
    },
    teamRow: {
      marginTop: 6,
      fontSize: 12,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    teamRole: {
      width: "60%",
    },
    teamName: {
      width: "35%",
      textAlign: "right",
    },
    contactSection: {
      marginTop: 30,
    },
    contactTitle: {
      fontSize: 14,
      fontWeight: "bold",
      marginBottom: 6,
    },
    contactSubtitle: {
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 4,
    },
    contactAddress: {
      fontSize: 12,
      lineHeight: 1.4,
      marginBottom: 8,
    },
    addressContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    addressColumn: {
      width: "48%",
    },
    contactPerson: {
      marginTop: 12,
    },
    personName: {
      fontSize: 12,
      fontWeight: "bold",
      marginBottom: 2,
    },
    personDetails: {
      fontSize: 12,
      lineHeight: 1.4,
    },
    projectAppreciationTitle: {
      marginTop: 100,
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 20,
      color: "#000",
    },
    projectAppreciationContent: {
      fontSize: 16,
      lineHeight: 1.6,
      color: "#000",
      whiteSpace: "pre-wrap",
    },
    detailsConsultancyTitle: {
      marginTop: 60,
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 20,
      color: "#000",
    },
    detailsConsultancyContent: {
      fontSize: 12,
      lineHeight: 1.5,
      color: "#000",
      whiteSpace: "pre-wrap",
    },
    lightingDesignTitle: {
      marginTop: 60,
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 20,
      color: "#000",
    },
    lightingDesignParagraph: {
      fontSize: 14,
      lineHeight: 1.6,
      color: "#000",
      whiteSpace: "pre-wrap",
      marginBottom: 20,
    },
    flowchartImage: {
      width: "90%",
      maxHeight: 400,
      alignSelf: "center",
      marginBottom: 10,
    },
    flowchartCaption: {
      fontSize: 14,
      fontWeight: 600,
      textAlign: "center",
      color: "#000",
    },
    // Quality Assurance Styles
    qualityAssuranceTitle: {
      marginTop: 80,
      fontSize: 24,
      fontWeight: "bold",
      color: "#000",
      marginBottom: 15,
    },
    qualityAssurancePara: {
      fontSize: 14,
      lineHeight: 1.6,
      color: "#000",
      marginBottom: 20,
    },
    developImage: {
      width: "85%",
      alignSelf: "center",
      marginBottom: 40,
    },
    certificationTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#000",
      marginBottom: 10,
    },
    certificationPara: {
      fontSize: 14,
      lineHeight: 1.6,
      color: "#000",
      marginBottom: 20,
    },
    certificateImage: {
      width: "60%",
      alignSelf: "center",
      marginBottom: 40,
    },
  });

  // DOCUMENT NUMBER FUNCTION FOR PDF
  const renderDocNumberPDF = (pageIndex) => {
    if (pageIndex === 0) return null;
    if (!data.project?.documentNumber) return null;

    return (
      <Text
        style={{
          fontSize: 10,
          fontWeight: "bold",
          textTransform: "uppercase",
          color: "#000",
          marginTop: 2,
        }}
      >
        DOCUMENT NUMBER : {data.project.documentNumber}
      </Text>
    );
  };

  // helper to find selected-projects page in saved pages
  const getSelectedProjectsPage = () => {
    return (data.pages || []).find((p) => p.type === "selected-projects") || { descriptions: {}, title: "4. SELECTED PROJECTS" };
  };

  // PAGE RENDER
  const renderPage = (pg, index) => {
    const project = data.project || {};

    // COVER PAGE
    if (pg.type === "cover") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={{ position: "absolute", top: 20, left: 20, width: 260 }} />
          <Text style={styles.coverTitle}>{project.name}</Text>
          <View style={{ marginTop: 10, height: 2, backgroundColor: "#000", width: "100%" }} />
          <Text style={styles.subtitle}>{project.subtitle}</Text>
          <Text style={styles.preparedFor}>{project.preparedFor}</Text>
          <Text style={styles.footerLeft}>{project.footerLeft}</Text>
          <Text style={styles.footerRight}>{project.footerRight}</Text>
        </Page>
      );
    }

    // TOC PAGE
    if (pg.type === "toc") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={styles.pageLogo} />

          {/* TOP RIGHT HEADER */}
          <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
            {project.date && <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>}
            {renderDocNumberPDF(index)}
          </View>

          <Text style={styles.tocTitle}>1. CONTENTS</Text>

          {pg.rows?.map((r, i) => (
            <View key={i} style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
              <Text style={{ width: 28, fontWeight: "bold" }}>{i + 1}.</Text>
              <Text style={{ width: 420 }}>{r.title}</Text>
              <View style={{ flex: 1 }} />
              <Text style={{ width: 60, textAlign: "right" }}>{r.pageNumber}</Text>
            </View>
          ))}

          <Text style={styles.footerLeft}>{project.name}</Text>
          <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
        </Page>
      );
    }

    // INTRO PAGE
    if (pg.type === "intro") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={styles.pageLogo} />

          {/* TOP RIGHT HEADER */}
          <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
            {project.date && <Text style={{ fontWeight: "bold" }}>{project.date}</Text>}
            {renderDocNumberPDF(index)}
          </View>

          <Text style={styles.introTitle}>2. INTRODUCTION</Text>
          <Text style={styles.introSubtitle}>2.1 PROJECT INFORMATION</Text>

          <Text style={styles.introPara}>{pg.introParagraph}</Text>

          <View style={{ marginTop: 8 }}>
            <Text style={{ fontWeight: "bold" }}>Project:</Text>
            <Text>{project.name}</Text>
          </View>

          <View style={{ marginTop: 8 }}>
            <Text style={{ fontWeight: "bold" }}>Contact:</Text>
            <Text>{pg.contact}</Text>
          </View>

          <View style={{ marginTop: 12 }}>
            <Text style={{ fontWeight: "bold" }}>
              The proposed Team for this project will be as follows:
            </Text>

            {pg.team?.map((t, i) => (
              <View key={i} style={styles.teamRow}>
                <Text style={styles.teamRole}>{t.role}</Text>
                <Text style={styles.teamName}>{t.name}</Text>
              </View>
            ))}
          </View>

          {/* CONTACT INFORMATION SECTION */}
          <View style={styles.contactSection}>
            <Text style={styles.contactTitle}>2.2 CONTACT INFORMATION</Text>

            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontWeight: "bold", marginBottom: 4 }}>
                For all communication relating to this proposal, please contact:
              </Text>
            </View>

            <View style={{ marginBottom: 8 }}>
              <Text style={styles.contactSubtitle}>Design Matrix</Text>
            </View>

            <View style={styles.addressContainer}>
              <View style={styles.addressColumn}>
                <Text style={{ fontWeight: "bold", marginBottom: 2 }}>Corporate Address</Text>
                <Text style={styles.contactAddress}>
                  3# Floor, Bharat Appt, 5, Local Shopping Centre, Ngdaogju, New Delhi-110062{"\n"}
                  Tel: +911141827115{"\n"}
                  Fax: +911141649339
                </Text>
              </View>

              <View style={styles.addressColumn}>
                <Text style={{ fontWeight: "bold", marginBottom: 2 }}>Regd. Address</Text>
                <Text style={styles.contactAddress}>
                  5-441, Greater Kailash – II{"\n"}
                  Email: info@desiqnmatrix.in{"\n"}
                  Web: http://www.designmatrix.in
                </Text>
              </View>
            </View>

            <View style={styles.contactPerson}>
              <Text style={{ fontWeight: "bold", marginBottom: 4 }}>Contact Person:</Text>
              <View style={styles.personDetails}>
                <Text style={styles.personName}>Mr. Harmeet Singh</Text>
                <Text>Director Design</Text>
                <Text>+919910234935</Text>
                <Text>Email: harmeet@desiqnmatrix.in</Text>
              </View>
            </View>
          </View>

          <Text style={styles.footerLeft}>{project.name}</Text>
          <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
        </Page>
      );
    }

    // PROJECT APPRECIATION PAGE (page 4 in your doc)
    if (pg.type === "project-appreciation") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={styles.pageLogo} />

          <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
            {project.date && <Text style={{ fontWeight: "bold" }}>{project.date}</Text>}
            {renderDocNumberPDF(index)}
          </View>

          <View style={{ marginTop: 100 }}>
            <Text style={styles.projectAppreciationTitle}>{pg.title}</Text>
            <Text style={styles.projectAppreciationContent}>{pg.content}</Text>
          </View>

          <Text style={styles.footerLeft}>{project.name}</Text>
          <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
        </Page>
      );
    }

  // SELECTED PROJECTS PAGE (Show ALL categories, compact layout)
if (pg.type === "selected-projects") {
  const selPage = getSelectedProjectsPage();
  const descs = selPage?.descriptions || {};
  const allCategories = data.images || {};

  return (
    <Page key={index} size="A4" style={styles.page} wrap={false}>
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP RIGHT HEADER */}
      <View style={{ position: "absolute", top: 20, right: 40 }}>
        {project.date && <Text style={{ fontWeight: "bold" }}>{project.date}</Text>}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 60 }}>
        {pg.title}
      </Text>

      <View style={{ marginTop: 15 }}>
        {Object.entries(allCategories).map(([category, images]) => {
          if (!images || images.length === 0) return null;

          const rows = [];
          for (let i = 0; i < images.length; i += 2) {
            rows.push({
              left: images[i],
              right: images[i + 1],
            });
          }

          return (
            <View key={category} style={{ marginBottom: 15 }}>
              
              {/* CATEGORY TITLE */}
              <Text style={{ fontSize: 12, marginBottom: 6, color: "#0a66c2" }}>
                {category.toUpperCase()}
              </Text>

              {rows.map((r, rowIdx) => (
                <View
                  key={rowIdx}
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  {/* LEFT */}
                  <View style={{ width: "48%" }}>
                    {r.left && (
                      <>
                        <Image
                          src={r.left.id}
                          style={{
                            width: "100%",
                            height: 180,   // 🔥 reduced height
                          }}
                        />
                        <Text style={{ marginTop: 3, fontSize: 8 }}>
                          {descs?.[category]?.[r.left.id] || ""}
                        </Text>
                      </>
                    )}
                  </View>

                  {/* RIGHT */}
                  <View style={{ width: "48%" }}>
                    {r.right && (
                      <>
                        <Image
                          src={r.right.id}
                          style={{
                            width: "100%",
                            height: 180,   // 🔥 reduced height
                          }}
                        />
                        <Text style={{ marginTop: 3, fontSize: 8 }}>
                          {descs?.[category]?.[r.right.id] || ""}
                        </Text>
                      </>
                    )}
                  </View>
                </View>
              ))}
            </View>
          );
        })}
      </View>

      {/* FOOTER */}
      <Text
        style={{
          position: "absolute",
          bottom: 20,
          left: 40,
          fontSize: 10,
        }}
        fixed
      >
        {project.name}
      </Text>

      <Text
        style={{
          position: "absolute",
          bottom: 20,
          right: 40,
          fontSize: 10,
        }}
        fixed
      >
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}

    // DETAILS OF CONSULTANCY PAGE (Page 6)
    if (pg.type === "details-consultancy") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={styles.pageLogo} />

          {/* TOP RIGHT HEADER */}
          <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
            {project.date && <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>}
            {renderDocNumberPDF(index)}
          </View>

          {/* TITLE */}
          <Text style={styles.detailsConsultancyTitle}>
            {pg.title}
          </Text>

          {/* CONTENT */}
          <Text style={styles.detailsConsultancyContent}>
            {pg.content}
          </Text>

          {/* FOOTER */}
          <Text style={styles.footerLeft}>{project.name}</Text>
          <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
        </Page>
      );
    }

    // LIGHTING DESIGN PROCESS PAGE (Page 7)
    if (pg.type === "lighting-design-process") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={styles.pageLogo} />

          {/* TOP RIGHT HEADER */}
          <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
            {project.date && <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>}
            {renderDocNumberPDF(index)}
          </View>

          {/* TITLE */}
          <Text style={styles.lightingDesignTitle}>
            {pg.title}
          </Text>

          {/* PARAGRAPH */}
          <Text style={styles.lightingDesignParagraph}>
            {pg.paragraph}
          </Text>

          {/* FLOWCHART IMAGE */}
          <Image 
            src="/flowchart.png" 
            style={styles.flowchartImage}
          />

          {/* FLOWCHART CAPTION */}
          <Text style={styles.flowchartCaption}>
            {pg.flowchartCaption}
          </Text>

          {/* FOOTER */}
          <Text style={styles.footerLeft}>{project.name}</Text>
          <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
        </Page>
      );
    }

// QUALITY ASSURANCE PAGE (Page 8) - ULTRA COMPACT VERSION
if (pg.type === "quality-assurance") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP RIGHT HEADER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT CONTAINER */}
      <View style={{ marginTop: 50 }}>
        {/* MAIN TITLE */}
        <Text style={{ fontSize: 20, fontWeight: "bold", color: "#000", marginBottom: 10 }}>
          {pg.title || "7. Quality Assurance Process"}
        </Text>

        {/* MAIN PARAGRAPH */}
        <Text style={{ fontSize: 11, lineHeight: 1.3, color: "#000", marginBottom: 15 }}>
          {pg.para || "The following diagram illustrates our QA process for each stage of design..."}
        </Text>

        {/* DEVELOP IMAGE */}
        <Image 
          src={pg.developImage || "/develop.png"} 
          style={{ width: "75%", alignSelf: "center", marginBottom: 15 }}
        />

        {/* CERTIFICATION TITLE */}
        <Text style={{ fontSize: 16, fontWeight: "bold", color: "#000", marginBottom: 5 }}>
          {pg.certificationTitle || "CERTIFICATION"}
        </Text>

        {/* CERTIFICATION PARAGRAPH */}
        <Text style={{ fontSize: 11, lineHeight: 1.3, color: "#000", marginBottom: 8 }}>
          {pg.certificationPara || "Design Matrix is ISO 2001:2015 certified by DNV for its quality management system standards since 2010."}
        </Text>

        {/* CERTIFICATION IMAGE */}
        <Image 
          src={pg.certificateImage || "/certification.png"} 
          style={{ width: "45%", alignSelf: "center" }}
        />
      </View>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
    </Page>
  );
}
    // TEXT PAGE
    if (pg.type === "text") {
      return (
        <Page key={index} size="A4" style={styles.page}>
          <Image src={getPageLogo(index)} style={styles.pageLogo} />

          {/* TOP RIGHT HEADER */}
          <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
            {project.date && <Text style={{ fontWeight: "bold" }}>{project.date}</Text>}
            {renderDocNumberPDF(index)}
          </View>

          <Text style={styles.bodyText}>{pg.content}</Text>

          <Text style={styles.footerLeft}>{project.name}</Text>
          <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
        </Page>
      );
    }
    // EXECUTION STRATEGY PAGE (Page 9)
if (pg.type === "execution-strategy") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP RIGHT HEADER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 70,
          marginBottom: 10,
          color: "#000",
        }}
      >
        {pg.title}
      </Text>

      {/* SUBTITLE */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
          marginBottom: 15,
          color: "#000",
        }}
      >
        {pg.subtitle}
      </Text>

      {/* CONTENT */}
      <Text
        style={{
          fontSize: 12,
          lineHeight: 1.6,
          whiteSpace: "pre-wrap",
          color: "#000",
        }}
      >
        {pg.content}
      </Text>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
    </Page>
  );
}
// CONSTRUCTION STAGES PAGE (Page 10)
if (pg.type === "construction-stages") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      
      {/* TOP-LEFT LOGO */}
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP-RIGHT HEADER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* PAGE TITLE */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 70,
          marginBottom: 15,
          color: "#000",
        }}
      >
        {pg.title}
      </Text>

      {/* CONTENT WITH SELECTIVE UNDERLINE */}
      {
        pg.content.split("\n").map((line, i) => {

          // UNDERLINE ONLY THIS SPECIFIC HEADING
          if (
            line.trim() ===
            "STAGE IV TENDER RETURN AND CONSTRUCTION DOCUMENTATION REVIEW"
          ) {
            return (
              <View key={i} style={{ marginBottom: 4 }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "bold",
                    color: "#000",
                  }}
                >
                  {line}
                </Text>

                {/* underline line */}
                <View
                  style={{
                    height: 1.4,
                    backgroundColor: "#000",
                    marginTop: -2, // removes the gap
                  }}
                />
              </View>
            );
          }

          // NORMAL LINES
          return (
            <Text
              key={i}
              style={{
                fontSize: 12,
                lineHeight: 1.6,
                color: "#000",
              }}
            >
              {line}
            </Text>
          );
        })
      }

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// LOGISTICS PAGE (Page 11)
if (pg.type === "logistics") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* LOGO */}
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP-RIGHT HEADER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN TITLE */}
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 20,
          color: "#000",
        }}
      >
        9. LOGISTICS
      </Text>

      {/* FEE DIVISION */}
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 10,
          color: "#000",
        }}
      >
        9.1 FEE DIVISION:
      </Text>

      <Text style={{ fontSize: 12, marginBottom: 15, color: "#000" }}>
        Design Matrix proposes a lighting design fee:
      </Text>

      {/* FEE BOX */}
      <View style={{ border: "2px solid #000", padding: 15, marginBottom: 20 }}>
        {/* Fee Amount */}
        <View style={{ flexDirection: "row", marginBottom: 8 }}>
          <Text style={{ width: "70%", fontWeight: "bold" }}>
            Fee for Lighting Design
          </Text>
          <Text style={{ width: "30%", textAlign: "right" }}>
            {pg.feeAmount || "₹ 11,00,000/-"}
          </Text>
        </View>

        {/* Rupees in Words */}
        <View style={{ flexDirection: "row", marginBottom: 15 }}>
          <Text style={{ width: "70%" }}>
            {pg.currencyLabel || "Rupees"}
          </Text>
          <Text
            style={{
              width: "30%",
              textAlign: "right",
              fontStyle: "italic",
            }}
          >
            {pg.amountInWords || "Eleven Lakhs Only (excluding GST)"}
          </Text>
        </View>

        {/* DESIGN STEPS HEADER */}
        <View
          style={{
            flexDirection: "row",
            borderBottom: "2px solid #000",
            paddingBottom: 5,
            marginBottom: 5,
          }}
        >
          <Text style={{ width: "70%", fontWeight: "bold" }}>
            Design Steps
          </Text>
          <Text style={{ width: "30%", textAlign: "right", fontWeight: "bold" }}>
            %
          </Text>
        </View>

        {/* DESIGN STEPS ROWS */}
        {(pg.feeBreakup || []).slice(0, 4).map((item, idx) => (
          <View key={idx} style={{ flexDirection: "row", marginBottom: 4 }}>
            <Text style={{ width: "70%" }}>{item.stage}</Text>
            <Text style={{ width: "30%", textAlign: "right" }}>
              {item.percentage}%
            </Text>
          </View>
        ))}

        {/* CONSTRUCTION STEPS HEADER */}
        <View
          style={{
            flexDirection: "row",
            borderBottom: "1px solid #000",
            paddingBottom: 5,
            marginTop: 8,
            marginBottom: 5,
          }}
        >
          <Text style={{ width: "70%", fontWeight: "bold" }}>
            Construction Steps
          </Text>
          <Text style={{ width: "30%", textAlign: "right", fontWeight: "bold" }}>
            %
          </Text>
        </View>

        {/* CONSTRUCTION STEPS ROWS */}
        {(pg.feeBreakup || []).slice(4).map((item, idx) => (
          <View key={idx} style={{ flexDirection: "row", marginBottom: 4 }}>
            <Text style={{ width: "70%" }}>{item.stage}</Text>
            <Text style={{ width: "30%", textAlign: "right" }}>
              {item.percentage}%
            </Text>
          </View>
        ))}

        {/* TOTAL FEE */}
        <View
          style={{
            flexDirection: "row",
            borderTop: "2px solid #000",
            paddingTop: 10,
            marginTop: 10,
          }}
        >
          <Text style={{ width: "70%", fontWeight: "bold" }}>
            TOTAL FEE
          </Text>
          <Text style={{ width: "30%", textAlign: "right", fontWeight: "bold" }}>
            {(() => {
              const total =
                (pg.feeBreakup || []).reduce(
                  (sum, it) => sum + (it.percentage || 0),
                  0
                ) || 0;
              return `${total}%`;
            })()}
          </Text>
        </View>
      </View>

      {/* NOTE */}
      <Text
        style={{
          fontSize: 10,
          fontStyle: "italic",
          marginTop: 10,
          color: "#000",
        }}
      >
        Note: the above breakup is for billing purposes only and if the scope changes, fee may change.
      </Text>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
    </Page>
  );
}

// TERMS AND CONDITIONS PAGE (Page 12) - COMPACT VERSION
if (pg.type === "terms-conditions") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* LOGO */}
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP-RIGHT HEADER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT - COMPACT */}
      <View style={{ marginTop: 80 }}>
        {/* TITLE */}
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 20,
            color: "#000",
          }}
        >
          {pg.title || "9.2 TERMS AND CONDITIONS:"}
        </Text>

        {/* CONTENT - SMALLER FONT AND TIGHTER SPACING */}
        <Text
          style={{
            fontSize: 13, // Reduced from 12
            lineHeight: 1.4, // Reduced from 1.6
            whiteSpace: "pre-wrap",
            color: "#000",
          }}
        >
          {pg.content}
        </Text>
      </View>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
    </Page>
  );
}
// PAGE 13 – VISUAL MATERIALS (AFTER TERMS & CONDITIONS)
if (pg.type === "visual-materials") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      
      {/* TOP-LEFT LOGO */}
      <Image src={getPageLogo(index)} style={styles.pageLogo} />

      {/* TOP-RIGHT HEADER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 15,
          color: "#000",
        }}
      >
        {pg.title || ""}
      </Text>

      {/* CONTENT */}
      <Text
        style={{
          fontSize: 12,
          lineHeight: 1.6,
          whiteSpace: "pre-wrap",
          color: "#000",
        }}
      >
        {pg.content}
      </Text>

      {/* FOOTER LEFT */}
      <Text style={styles.footerLeft}>{project.name}</Text>

      {/* FOOTER RIGHT */}
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
    </Page>
  );
}
// INSURANCE PAGE – ONLY RIGHT SIDE LOGO
if (pg.type === "insurance-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* DM LOGO LEFT */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* DATE + DOC NO RIGHT */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 20,
          color: "#000"
        }}
      >
        {pg.title}
      </Text>

      {/* RIGHT SIDE LOGO */}
      <View style={{
        width: "100%",
        flexDirection: "row",
        justifyContent: "flex-end",
        marginBottom: 15
      }}>
        <Image
          src={pg.image || "/insurance.png"}
          style={{
            width: 180,
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 4
          }}
        />
      </View>

      {/* FULL WIDTH TABLE */}
      <View style={{ width: "100%", borderWidth: 1, borderColor: "#000" }}>
        {pg.table.map((row, i) => (
          <View key={i} style={{ flexDirection: "row", borderBottomWidth: 1, borderColor: "#000" }}>
            
            <View style={{ width: "35%", borderRightWidth: 1, borderColor: "#000", padding: 6 }}>
              <Text style={{ fontSize: 11, fontWeight: "bold" }}>{row[0]}</Text>
            </View>

            <View style={{ width: "65%", padding: 6 }}>
              <Text style={{ fontSize: 11 }}>{row[1]}</Text>
            </View>

          </View>
        ))}
      </View>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// PAGE 15 – CORE IMAGE PAGE
if (pg.type === "core-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* CENTER IMAGE */}
      <Image
        src={pg.image || "/core.png"}
        style={{
          width: "80%",
          marginTop: 120,
          alignSelf: "center",
          borderWidth: 1,
          borderColor: "#ccc"
        }}
      />

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// DECLARATION PAGE (Page 16)
if (pg.type === "declaration-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 20,
          color: "#000",
        }}
      >
        {pg.title}
      </Text>

      {/* MAIN CONTENT */}
      <Text
        style={{
          fontSize: 12,
          lineHeight: 1.6,
          marginBottom: 20,
          color: "#000",
          whiteSpace: "pre-wrap",
        }}
      >
        {pg.content}
      </Text>

      {/* FOR & ON BEHALF */}
      <Text
        style={{
          fontWeight: "bold",
          marginBottom: 5,
          color: "#000",
        }}
      >
        For and on Behalf of:
      </Text>

      <Text
        style={{
          marginBottom: 15,
          color: "#000",
        }}
      >
        Design Matrix
      </Text>

      {/* STAMP IMAGE — NO BORDER */}
      <View
        style={{
          width: 150,
          height: 150,
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          marginBottom: 10,
        }}
      >
        <Image
          src={pg.stamp}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </View>

      {/* SIGNER NAME */}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "bold",
          marginTop: 5,
          color: "#000",
        }}
      >
        {pg.signerName}
      </Text>

      {/* SIGNER DESIGNATION */}
      <Text
        style={{
          fontSize: 11,
          marginTop: 2,
          color: "#000",
        }}
      >
        {pg.signerDesignation}
      </Text>

      {/* FOOTER LEFT */}
      <Text style={styles.footerLeft}>{project.name}</Text>

      {/* FOOTER RIGHT */}
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// CONCLUSION PAGE (Page 17)
if (pg.type === "conclusion-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right"
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 20,
          color: "#000"
        }}
      >
        {pg.title}
      </Text>

      {/* MAIN CONTENT */}
      <Text
        style={{
          fontSize: 12,
          lineHeight: 1.6,
          marginBottom: 20,
          color: "#000",
          whiteSpace: "pre-wrap"
        }}
      >
        {pg.content}
      </Text>

      {/* SIGNATURE LABEL */}
      <Text
        style={{
          fontWeight: "bold",
          marginBottom: 5,
          color: "#000"
        }}
      >
        For and on behalf of:
      </Text>

      <Text
        style={{
          marginBottom: 15,
          color: "#000"
        }}
      >
        Design Matrix
      </Text>

      {/* STAMP IMAGE – NO BORDER */}
      <View
        style={{
          width: 150,
          height: 150,
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          marginBottom: 10
        }}
      >
        <Image
          src={pg.stamp}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain"
          }}
        />
      </View>

      {/* SIGNER NAME */}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "bold",
          marginTop: 5,
          color: "#000"
        }}
      >
        {pg.signerName}
      </Text>

      {/* SIGNER DESIGNATION */}
      <Text
        style={{
          fontSize: 11,
          marginTop: 2,
          color: "#000"
        }}
      >
        {pg.signerDesignation}
      </Text>

      {/* FOOTER LEFT */}
      <Text style={styles.footerLeft}>{project.name}</Text>

      {/* FOOTER RIGHT */}
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
 // PAGE 18 – CONTRACT PAGE
if (pg.type === "contract-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 20,
          color: "#000"
        }}
      >
        {pg.title || "14. CONTRACT PAGE"}
      </Text>

      {/* CONTRACT SENTENCE */}
      <Text
        style={{
          fontSize: 12,
          marginBottom: 40,
          color: "#000"
        }}
      >
        {pg.contractLine || 
          "Contract signed this day, ________________________________________ 2025."}
      </Text>

      {/* SIGNATURE AREA */}
      <View
        style={{
          width: "100%",
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 20
        }}
      >

        {/* LEFT SIDE BLOCK */}
        <View style={{ width: "45%" }}>

          <Text style={{ fontWeight: "bold", marginBottom: 4, color: "#000" }}>
            {pg.leftHeading || "For and on Behalf of:"}
          </Text>

          <Text style={{ marginBottom: 20, color: "#000" }}>
            {pg.leftCompany || "Design Matrix"}
          </Text>

          {/* STAMP IMAGE */}
          <View style={{
            width: 150,
            height: 150,
            overflow: "hidden",
            marginBottom: 10
          }}>
            <Image
              src={pg.stamp || "/stamp.png"}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </View>

          <Text style={{ fontWeight: "bold", marginTop: 5, color: "#000" }}>
            {pg.signerName || "Harmeet Singh"}
          </Text>

          <Text style={{ marginTop: 2, color: "#000" }}>
            {pg.signerDesignation || "Design Director"}
          </Text>

          {/* UNDERLINE + TEXT BELOW LEFT */}
          <View style={{ marginTop: 25 }}>
            <View
              style={{
                height: 1,
                backgroundColor: "#000",
                marginBottom: 4
              }}
            />
            <Text style={{ fontSize: 10, color: "#000" }}>
              {pg.leftStampLine || "(Date, Sign and Company Stamp)"}
            </Text>
          </View>
        </View>

        {/* RIGHT SIDE BLOCK */}
        <View style={{ width: "45%" }}>

          <Text style={{ fontWeight: "bold", marginBottom: 4, color: "#000" }}>
            {pg.rightHeading || "Confirmed and Accepted"}
          </Text>

          <Text style={{ marginBottom: 90, color: "#000" }}>
            {pg.rightParty || "Client"}
          </Text>

          {/* UNDERLINE + TEXT BELOW RIGHT (MOVED DOWN 225px) */}
          <View style={{ marginTop: 147 }}>
            <View
              style={{
                height: 1,
                backgroundColor: "#000",
                marginBottom: 4
              }}
            />
            <Text style={{ fontSize: 10, color: "#000" }}>
              {pg.rightStampLine || "(Date, Sign and Company Stamp)"}
            </Text>
          </View>

        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={styles.footerLeft}>{project.name}</Text>

      {/* FOOTER RIGHT */}
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// PAGE 19 – DESIGN METHODOLOGY
if (pg.type === "design-methodology") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOC NO */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10 }}>{project.date}</Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 10,
          color: "#000",
        }}
      >
        15. DESIGN METHODOLOGY
      </Text>

      {/* PARAGRAPH */}
      <Text
        style={{
          fontSize: 11,
          lineHeight: 1.3,
          marginBottom: 20,
          whiteSpace: "pre-wrap",
          color: "#000"
        }}
      >
        {pg.content}
      </Text>

      {/* LOGICAL CIRCUITING TITLE */}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "bold",
          marginBottom: 6,
          color: "#000",
        }}
      >
        Drawing with Logical Circuiting
      </Text>

      {/* LOGICAL IMAGE — ACTUAL SIZE */}
      <Image
        src={pg.logicalImage || "/logical.png"}
        style={{
          marginBottom: 20,
          maxWidth: "100%",  // prevents overflow
        }}
      />

      {/* SINGLE LINE DIAGRAM TITLE */}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "bold",
          marginBottom: 6,
          color: "#000",
        }}
      >
        Single-line diagram for the lighting control system
      </Text>

      {/* SINGLE IMAGE — ACTUAL SIZE */}
      <Image
        src={pg.singleImage || "/single.png"}
        style={{
          marginBottom: 20,
          maxWidth: "80%",
        }}
      />

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// PAGE 20 – EMPIRICAL + CONTROL PAGE
if (pg.type === "empirical-control-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT HEADER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* EMPIRICAL ANALYSIS */}
      <View style={{ marginTop: 40 }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginBottom: 6,
            color: "#000",
          }}
        >
          Empirical Analysis
        </Text>

        <Image
          src={pg.empiricalImage}
          style={{
            width: "75%",
            alignSelf: "center",
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 4,
          }}
        />
      </View>

      {/* CONTROL SCHEDULE */}
      <View style={{ marginTop: 25 }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginBottom: 6,
            color: "#000",
          }}
        >
          Control Schedule
        </Text>

        <Image
          src={pg.controlImage}
          style={{
            width: "95%",
            alignSelf: "center",
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 4,
          }}
        />
      </View>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>
      
    </Page>
  );
}

// PAGE 21 – BOQ + SPECIFICATION SHEETS
if (pg.type === "boq-spec-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* DATE + DOCUMENT NUMBER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>{project.date}</Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* BILL OF QUANTITIES */}
      <View style={{ marginTop: 60 }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginBottom: 8,
            color: "#000",
          }}
        >
          Bill of quantities
        </Text>

        <Image
          src={pg.billImage}
          style={{
            width: "90%",
            alignSelf: "center",
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 4,
          }}
        />
      </View>

      {/* SPECIFICATION SHEETS */}
      <View style={{ marginTop: 40 }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginBottom: 8,
            color: "#000",
          }}
        >
          Specification sheets
        </Text>

        <Image
          src={pg.sheetImage}
          style={{
            width: "90%",
            alignSelf: "center",
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 4,
          }}
        />
      </View>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// PAGE 22 – LIGHTING CONTROL SYSTEM, ZONING PLANS
if (pg.type === "lighting-zoning-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* DATE + DOCUMENT NUMBER */}
      <View style={{ position: "absolute", top: 20, right: 40, textAlign: "right" }}>
        {project.date && (
          <Text style={{ fontWeight: "bold", color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* HEADING */}
      <Text
        style={{
          fontSize: 12,
          fontWeight: "bold",
          marginTop: 60,
          marginBottom: 10,
          color: "#000"
        }}
      >
        Lighting control system, zoning plans
      </Text>

      {/* IMAGE */}
      <Image
        src={pg.lightingImage}
        style={{
          width: "90%",
          alignSelf: "center",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 4
        }}
      />

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// PAGE 23 – PERSONNEL PROFILE
if (pg.type === "page-23") {
  return (
    <Page key={index} size="A4" style={styles.page}>

      {/* LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* DATE + DOC NUMBER */}
      <View 
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold" }}>{project.date}</Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* TITLE */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginTop: 80,
          marginBottom: 20,
        }}
      >
        17. PERSONNEL PROFILE
      </Text>

      {/* PROFILE CONTENT */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        
        {/* PHOTO */}
        <Image
          src={pg.photo}
          style={{
            width: 140,
            height: 180,
            objectFit: "cover",
            borderWidth: 1,
            borderColor: "#ccc",
          }}
        />

        {/* RIGHT SIDE DETAILS */}
        <View style={{ width: "60%" }}>
          <Text style={{ fontSize: 12, fontWeight: "bold" }}>
            Countries of Work Experience:
          </Text>
          <Text style={{ fontSize: 11, marginBottom: 10 }}>
            {pg.countries}
          </Text>

          <Text style={{ fontSize: 12, fontWeight: "bold" }}>
            Languages:
          </Text>
          <Text style={{ fontSize: 11 }}>
            {pg.languages}
          </Text>
        </View>

      </View>

      {/* FOOTER */}
      <Text style={styles.footerLeft}>{project.name}</Text>
      <Text style={styles.footerRight}>Lighting Design Service Proposal</Text>

    </Page>
  );
}
// PAGE 23 – PERSONAL PROFILE PAGE (Sanjeev Nangia) - COMPACT VERSION
if (pg.type === "personal-profile-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - START HIGHER */}
      <View style={{ marginTop: 80 }}>
        {/* NAME & DESIGNATION - SMALLER */}
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 2 }}>
          {pg.name || "Sanjeev Nangia"}
        </Text>
        <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>
          {pg.designation || "Founding Partner & Principal Director"}
        </Text>

        {/* HORIZONTAL LINE - THINNER */}
        <View
          style={{
            height: 0.5,
            backgroundColor: "#000",
            marginBottom: 8,
          }}
        />

        {/* TWO-COLUMN LAYOUT */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {/* LEFT COLUMN (70%) */}
          <View style={{ width: "68%" }}>
            {/* BASIC INFO - SMALLER */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Date of Birth: </Text>
                {pg.dateOfBirth || "30/11/1959"}
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Nationality: </Text>
                {pg.nationality || "Indian"}
              </Text>
            </View>

            {/* EDUCATION - SMALLER */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Education:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.education || "Directorate of Marine Engineering, Bachelor of Marine Engineering, 1982"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* MEMBERSHIPS - SMALLER */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Membership of Professional Associations:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.memberships || "Member of Illuminating Engineering Society of North America\nAwarded Member status from Institute of Engineers, India, 1995"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* EMPLOYMENT RECORD - SMALLER & SHORTER */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Employment Record:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.employment || `2006 – Present: Design Matrix, New Delhi, Mumbai, Bengaluru, Sydney – Founding Partner & Principal Director
2016 – Present: Design Objects, New Delhi – Founding Partner
2014 – Present: Despoke, New Delhi – Founding Partner
2017 – Present: King Network, New Delhi – Founding Partner
2007 – Present: mCultural Infrastructure Consulting Pvt. Ltd – Managing Director
2008 – 2009: IAD India Pvt. Ltd, New Delhi – Principal
2009 – Present: China Engineering Pvt. Ltd, New Delhi – Managing Director
1982 – 1992: Orient Slip Management, Hong Kong – Chief Engineer`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* CURRENT ASSIGNED TASKS - SMALLER */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Current Assigned Tasks:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.currentTasks || `2006 – Present, Design Matrix, Founding Partner & Principal Director`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* MAHABOODI TEMPLE - SMALLER & MORE COMPACT */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Mahaboodi Temple, Bedinger:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.templeTask || `During the team in the design of the temple as a service and offering the staff of Dejan, conducted CSR training, Sanjeev's design overlooked the design, coordinated its well as execution of the project. During the year, while approach for the lighting proposal and ensuring an aesthetic and context sensitive solution through selection and installation of products is reflective of his design, understanding and understanding of how to work with at site to personally enhance seamless integration of services with the lighting design and a smooth-access integration between the various stakeholders – both of which are key to the success of the project. His personal research and study of Buddha and his philosophy and the religion comes together in the design of a bespoke and top lantern for the project.`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* CITY PALACE - SMALLER & MORE COMPACT */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                City Palace, Jaipur:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.palaceTask || `Sanjeev's content service approach is the driver behind the lighting design concept for the project. His vast knowledge repository and experience of electrical at site, helped ensure a minimally invasive installation in his heritage structure. Under his direction, Dejgan Marks not only put together the lighting and electrical design for this project in the absence of any architectural or services drawing, but also closely coordinated the provisioning and installation of the (friends) lighting for the complex. While consultant shortlisting process was long and drawn out access to finish, the whole project took less than a year from start to finish.`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* WATM1 - SMALLER & MORE COMPACT */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                WATM1, Ankadakha d'Italia, New Delhi:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.watm1Task || `Ankadakha has been one of the very through a bespoke site of several companies that take part through offering a different installation along a tree-faced backyard offering a wide space. It offers perspective from each other point, designed visualizations and art direction. This way in developing the concept here is a two people care over some the same work done. Developed by the "Light First" event at the Italian Consulate in New Delhi, the installation received much appreciation and media attention. Based on Daniel Katherenberg a popular notion of "What You See Is All There Is" – it symbolizes the cognitive bias-as and heuristics that color our perceptions.`}
              </Text>
            </View>
          </View>

          {/* RIGHT COLUMN (32%) */}
          <View style={{ width: "32%" }}>
            {/* PROFILE IMAGE */}
            <Image
              src={pg.profileImage || "/nangia.png"}
              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 4,
                marginBottom: 10,
              }}
            />

            {/* COUNTRIES OF WORK EXPERIENCE */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Countries of Work Experience:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.countries || "India, Kenya, Zambia, Congo, Bahrain, United Arab Emirates."}
              </Text>
            </View>

            {/* LANGUAGES */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Languages:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.languages || "English: Fluent; Hindi: Fluent"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT - SMALLER */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 10, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT - SMALLER */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 10, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 24 – SANJEEV NANGIA PAGE 2 (COMPACT ONE-PAGE VERSION)
if (pg.type === "sanjeev-page-2") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - COMPACT */}
      <View style={{ marginTop: 80, fontSize: 11, lineHeight: 1.3 }}>
        {/* EXPERIENCE SECTION - COMPACT */}
        {pg.sections?.experience?.map((exp, idx) => (
          <View key={idx} style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 11, fontWeight: "bold", marginBottom: 2 }}>
              {exp.period}
            </Text>
            <Text style={{ fontSize: 11, fontWeight: "bold", marginBottom: 2 }}>
              {exp.company}, {exp.role}
            </Text>
            <Text style={{ fontSize: 11, lineHeight: 1.3, whiteSpace: "pre-wrap" }}>
              {exp.description}
            </Text>
          </View>
        ))}

        {/* SEPARATOR LINE - THIN */}
        <View
          style={{
            height: 0.5,
            backgroundColor: "#000",
            marginTop: 15,
            marginBottom: 20,
            width: "100%",
          }}
        />

        {/* TWO COLUMN LAYOUT - COMPACT */}
        <View style={{ flexDirection: "row", width: "100%", gap: 30 }}>
          {/* LEFT COLUMN - AWARDS */}
          <View style={{ width: "50%" }}>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 10, textDecoration: "underline" }}>
              Awards Received:
            </Text>
            {pg.sections?.awards?.map((award, idx) => (
              <View key={idx} style={{ marginBottom: 8, flexDirection: "row" }}>
                <Text style={{ width: 12, fontSize: 10, fontWeight: "bold", paddingTop: 1 }}>•</Text>
                <Text style={{ flex: 1, fontSize: 10, lineHeight: 1.3, whiteSpace: "pre-wrap" }}>
                  {award}
                </Text>
              </View>
            ))}
          </View>

          {/* RIGHT COLUMN - PUBLICATIONS */}
          <View style={{ width: "50%" }}>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 10, textDecoration: "underline" }}>
              Publications
            </Text>
            {pg.sections?.publications?.map((pub, idx) => (
              <View key={idx} style={{ marginBottom: 8, flexDirection: "row" }}>
                <Text style={{ width: 12, fontSize: 10, fontWeight: "bold", paddingTop: 1 }}>•</Text>
                <Text style={{ flex: 1, fontSize: 10, lineHeight: 1.3, whiteSpace: "pre-wrap" }}>
                  {pub}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 11, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 11, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 25 – HARM EET SINGH ISSAR PERSONAL PROFILE (COMPACT ONE-PAGE VERSION)
if (pg.type === "harmeet-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - COMPACT */}
      <View style={{ marginTop: 80, fontSize: 11, lineHeight: 1.3 }}>
        {/* NAME & DESIGNATION */}
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 2 }}>
          {pg.name || "Harmeet Singh Issar"}
        </Text>
        <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>
          {pg.designation || "Founding Partner and Design Director"}
        </Text>

        {/* HORIZONTAL LINE */}
        <View
          style={{
            height: 0.5,
            backgroundColor: "#000",
            marginBottom: 8,
          }}
        />

        {/* TWO-COLUMN LAYOUT */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {/* LEFT COLUMN (68%) */}
          <View style={{ width: "68%" }}>
            {/* BASIC INFO */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Date of Birth: </Text>
                {pg.dateOfBirth || "17/12/2023"}
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Nationality: </Text>
                {pg.nationality || "Indian"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* EDUCATION */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Education:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.education || "Gurv Ngaral Dev Engineering Culture, Delhi\nD.E. in Electronic & Communication, 2020"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* MEMBERSHIPS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Membership of Professional Associations:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.memberships || "Vice President Lghtang Dengyang Association of India (LDA)\nInternational Association of Lighting Designers (MET) (IBA)"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* EMPLOYMENT RECORD */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Employment Record:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.employment || `2006 – Present: Design Matrix, New Delhi, Marina, Bengaluru, Senegal – Founding Partner & Design Director
2014 – Present: Despoke, New Delhi – Founding Partner
2015 – Present: Design Objects, New Delhi – Founding Partner
2008 – 2009: IAD India Pvt. Ltd., New Delhi – Principal
2009 – Present: China Engineering Pvt. Ltd., New Delhi – Managing Director
1982 – 1992: Orient Ship Management, Hong Kong – Chief Engineer`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* CURRENT ASSIGNED TASKS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Current Assigned Tasks:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.currentTasks || `2006 – Present, Design Matrix, Founding Partner & Design Director`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* JCB VILLAGE EXPERIENCE CENTRE */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                JCB Village Experience Centre:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.jcbTask || `Supporting the service has extensive expertise. Moreover this issue has been important in developing media and abroad. This was an industry-wide organisation that has a wide range of stakeholders to develop the new 'Skin's all JCB village experience programme.`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* HERITAGE TRANSPORT MUSEUM */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Heritage Transport Museum, Bilkispur:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.heritageTask || `A project has set strategic conditions for our associates, serving the central many fields of support. It is crucial to encourage local residents to access information from their community. The main focus of this area is to provide services to the communities and communities they are working with. In addition, it is essential to ensure that the community is working with and to help them improve their lives.`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* LIGHTING MISSION PLANNING */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Lighting Mission planning for Australia, Delhi International Airport:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.airportTask || `The first two largest international flights are equipped with a five-degree development of the municipality located starting north by the city. Overall full Airport, Establishing unmanaging performance criteria for its mission based on the current number of flights were applied. To create a low flight range, we will see all the "local" planned areas in respect of the day-to-day travel restrictions. These targets encompassed the following areas: the northern and southern parts of the town, the south and west of the city, and the east of the city.`}
              </Text>
            </View>
          </View>

          {/* RIGHT COLUMN (32%) */}
          <View style={{ width: "32%" }}>
            {/* PROFILE IMAGE */}
            <Image
              src={pg.profileImage || "/harmeet.png"}
              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 4,
                marginBottom: 10,
              }}
            />

            {/* COUNTRIES OF WORK EXPERIENCE */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Countries of Work Experience:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.countries || "Chile Kumar, Zandan, Gangu, Raham, United Arab Emirates"}
              </Text>
            </View>

            {/* LANGUAGES */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Languages:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.languages || "English: French; French; French; English: French"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 8,
              }}
            />

            {/* GREATER BANGALORE */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Greater Bangalore Customs, Bengaluru:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.greaterTask || `Greece over 25 years, highways and general sectors for the construction of the region have already been built. The site is also provided by the government and other staff who are not able to maintain operational resources. Delegin has also been actively involved in a recent lighting design for the public sector. Following recently the invitation of the local people who interviewed and work there, to attend the municipal gymnasium reports, local staff have become obliged to meet needs and the physical environment of the municipalities, providing safe guidance.`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 8,
              }}
            />

            {/* SRI KALI KHAN TEMPLET */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Sri Kali Khan Templet, Delhi:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.sriTask || "Sri Kali Khan Templet, Delhi"}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 10, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 10, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 26 - Additional Content Page (COMPACT ONE-PAGE VERSION)
if (pg.type === "page-26") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 9, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - ULTRA COMPACT */}
      <View style={{ marginTop: 60 }}>
        {/* HOTEL SANKARA SECTION - COMPACT */}
        <View style={{ marginBottom: 10 }}>
          <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 2, color: "#000" }}>
            {pg.sections?.hotelSankara?.title || "Hotel Sankara, Nairobi, Kenya"}
          </Text>
          <Text style={{ fontSize: 9, lineHeight: 1.2, color: "#000" }}>
            {pg.sections?.hotelSankara?.content || "Directing the lighting design for this 5 star property in the Westlands suburb, Harmeet was closely involved in the final approval and selection of light fixtures sourced from the far east, as well as the final aiming and commissioning of the lighting system."}
          </Text>
        </View>

        {/* PHILIPS ELECTRONICS SECTION - COMPACT */}
        <View style={{ marginBottom: 10 }}>
          <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 2, color: "#000" }}>
            {pg.sections?.philips?.title || "2006 – 2007, Philips Electronics India Limited. (Lighting Division), Solid State Lighting Systems Specialist"}
          </Text>
          <Text style={{ fontSize: 9, lineHeight: 1.2, color: "#000" }}>
            {pg.sections?.philips?.content || "Design and technical support on Solid State Lighting to central and regional lighting design teams for Philips India and its application in various fields."}
          </Text>
        </View>

        {/* LIGHT SOUND IMAGES SECTION - COMPACT */}
        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 2, color: "#000" }}>
            {pg.sections?.lightSound?.title || "2002 – 2007, Light Sound Images System Private Limited, Engineering & Design Manager"}
          </Text>
          
          <View style={{ paddingLeft: 8 }}>
            {/* RELATIONSHIP MANAGEMENT */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1, color: "#000" }}>
                Relationship Management:
              </Text>
              <Text style={{ fontSize: 8, lineHeight: 1.15, color: "#000" }}>
                {pg.sections?.lightSound?.relationship || "Giving presentations & demonstrations to prospective and current clients; overseeing teams for various techno-commercial functions for securing lighting projects; ensuring customer satisfaction through effective delivery management & after-sales support for intelligent lighting and lighting control systems"}
              </Text>
            </View>

            {/* PROJECT MANAGEMENT */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1, color: "#000" }}>
                Project Management:
              </Text>
              <Text style={{ fontSize: 8, lineHeight: 1.15, color: "#000" }}>
                {pg.sections?.lightSound?.project || "Monitoring projects with respect to cost -resource deployment, time over-runs and quality compliance to ensure execution of projects within the time & cost parameters."}
              </Text>
            </View>

            {/* SYSTEMS DESIGN & DEVELOPMENT */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1, color: "#000" }}>
                Systems Design & Development:
              </Text>
              <Text style={{ fontSize: 8, lineHeight: 1.15, color: "#000" }}>
                {pg.sections?.lightSound?.systems || "Requirement analysis and finalizing; establishing specifications; design validation and prototype development, including programming & coding using proprietary software; testing & inspection / quality assurance; commissioning of lighting management system and high-end audio & video control systems."}
              </Text>
            </View>
          </View>
        </View>

        {/* SEPARATOR LINE - THIN */}
        <View
          style={{
            height: 0.4,
            backgroundColor: "#000",
            marginVertical: 8,
            width: "100%",
          }}
        />

        {/* TWO COLUMN LAYOUT - VERY COMPACT */}
        <View style={{ flexDirection: "row", width: "100%", gap: 20 }}>
          {/* LEFT COLUMN - AWARDS */}
          <View style={{ width: "50%" }}>
            <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 6, textDecoration: "underline", color: "#000" }}>
              Awards Received:
            </Text>
            <View style={{ maxHeight: 250 }}>
              {pg.sections?.awards?.map((award, idx) => (
                <Text key={idx} style={{ fontSize: 8, lineHeight: 1.1, marginBottom: 2, color: "#000" }}>
                  {award}
                </Text>
              ))}
            </View>
          </View>

          {/* RIGHT COLUMN - PUBLICATIONS */}
          <View style={{ width: "50%" }}>
            <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 6, textDecoration: "underline", color: "#000" }}>
              Publications
            </Text>
            <View style={{ maxHeight: 250 }}>
              {pg.sections?.publications?.map((pub, idx) => (
                <Text key={idx} style={{ fontSize: 8, lineHeight: 1.1, marginBottom: 2, color: "#000" }}>
                  {pub}
                </Text>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT - SMALLER */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 9, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT - SMALLER */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 9, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 27 – NIVEDITA SEHRAWAT PERSONAL PROFILE (COMPACT ONE-PAGE VERSION)
if (pg.type === "nivedita-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - COMPACT */}
      <View style={{ marginTop: 80, fontSize: 11, lineHeight: 1.3 }}>
        {/* NAME & DESIGNATION */}
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 2 }}>
          {pg.name || "Nivedita Sehrawat"}
        </Text>
        <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>
          {pg.designation || "Partner & Creative Director"}
        </Text>

        {/* HORIZONTAL LINE */}
        <View
          style={{
            height: 0.5,
            backgroundColor: "#000",
            marginBottom: 8,
          }}
        />

        {/* TWO-COLUMN LAYOUT */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {/* LEFT COLUMN (68%) */}
          <View style={{ width: "68%" }}>
            {/* BASIC INFO */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Date of Birth: </Text>
                {pg.dateOfBirth || "15/06/1983"}
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Nationality: </Text>
                {pg.nationality || "Indian"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* EDUCATION */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Education:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.education || "School of Planning and Architecture, Bachelor of Architecture, 2006\nIndian Institute of Technology, Delhi, 2021\nMaster's in Business Administration (Exec)"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* MEMBERSHIPS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Membership of Professional Associations:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.memberships || "Council of Architecture, India\nRegional Co-Ordinated for India (2021 – 2023)\nInternational Association of Lighting Designers (IALD), USA\nAssociate Member, Lighting Designers' Association of India (LIDAI)\nMember, Indian Institute of Interior Designers, Delhi Chapter"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* EMPLOYMENT RECORD */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Employment Record:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.employment || `2013 – Present: Design Matrix, New Delhi, Mumbai, Bengaluru, Sydney – Partner & Creative Director
2015 – Present: Design Objects, New Delhi – Founding Partner
2014 – Present: Beepoke, New Delhi – Founding Partner
2008 – 2013: Design Matrix, New Delhi – Lighting Designer
2007 – 2008: Kaarn, New Delhi – Associate Architect`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* CURRENT ASSIGNED TASKS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Current Assigned Tasks:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.currentTasks || `Previous Assigned Tasks  
2013 – Present; Design Matrix, Partner & Creative Director`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* TRUMP TOWERS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Trump Towers, Gurugram & Kolkata:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.trumpTowersTask || `Trump Towers, Gurugram & Kolkata
Nivedita is fore fronting the design of the façade, interior and landscape lighting for the luxury branded residences. Lighting has been conceived as integral to the façade Design Matrix cameo on board in 2017, and it is closely involved in the design vs value proposition of the development as construction of shell is on-going at site`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* SWAMINARAYAN TEMPLE */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Stree Cutch Swaminarayan Temple, Nairobi:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.templeTask || `Stree Cutch Swaminarayan Temple, Nairobi,
One of the first temples for the sect in the African continent, the façade lighting is designed to transform from a subtle, elegant enhancement of the fire detailing and craftsman up in stone to more celebratory expression of devotion and religious fervor.`}
              </Text>
            </View>
          </View>

          {/* RIGHT COLUMN (32%) */}
          <View style={{ width: "32%" }}>
            {/* PROFILE IMAGE */}
            <Image
              src={pg.profileImage || "/nivedita.png"}
              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 4,
                marginBottom: 10,
              }}
            />

            {/* COUNTRIES OF WORK EXPERIENCE */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Countries of Work Experience:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.countries || "India, Kenya, Zambia, Congo, Bahrain, United Arab Emirates."}
              </Text>
            </View>

            {/* LANGUAGES */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Languages:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.languages || "English: Fluent; Hindi: Fluent"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 8,
              }}
            />

            {/* HOTEL IBIS */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Hotel Ibis, Pune, Jaipur, Nasik, New Delhi, Chennai, Mumbai, Hyderabad, Bengaluru:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.hotelIbisTask || `Hotel Ibis, Pune, Jaipur, Nasik, New Delhi, Chennai, Mumbai, Hyderabad, Bengaluru
He this chain of hotels in India feature dynamic and vibrant interiors wherein lighting plays an important role increasing a young, energetic ambience and the overall guest experience. With minimal landscape opportunities afforded an opportunity to be uniquely memorable to every property and every city.`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 8,
              }}
            />

            {/* THE BROOK */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                the brook, Bengaluru:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.brookTask || `the brook, Bengaluru
Inspired by Lord Alfred Temyson's poem by the same name, "brook" is a custom-designed, dynamic installation. Floating above the dining space of a large corporate headquarters it makes for an arresting view from the façade and an engaging experience when indoor. The installation is composed of nearly 800 light fixtures, weighing 17 tons, spread over 1500 sq. ft., suspended mid-air at 17" above floor. From creating structural integrity, to the inter-wearving of building services: from logistic planning, to the coming together of architectural thought, training, intent, product design, structural engineering & electrical trades, "the brook" represents life & an ecosystem in itself`}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 10, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 10, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 28 – NIVEDITA SEHRAWAT PAGE 2
if (pg.type === "nivedita-page-2") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - COMPACT */}
      <View style={{ marginTop: 80 }}>
        {/* HERITAGE TRANSPORT MUSEUM */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 11, fontWeight: "bold", marginBottom: 4, color: "#000" }}>
            {pg.sections?.heritageMuseum?.title || "The Heritage Transport Museum, Bilaspur"}
          </Text>
          <Text style={{ fontSize: 10, lineHeight: 1.3, color: "#000", whiteSpace: "pre-wrap" }}>
            {pg.sections?.heritageMuseum?.content || "The lighting design for the museum takes a inspiration from what is increasingly becoming an effective and widely accepted management technique the world over – Jugaad innovation. The lighting does what needs to be done with a complete disregard to what is conventionally applied in this type of situation. The design of the light fixture developed for the project, using locally and readily available material and skill, makes no fuss and has no pretensions. Yet it conceals contemporary lighting technology which replaces the energy inefficient, short-life tungsten halogen lamp and reduces operational and maintenance costs for the museum. The so called Jugaad automotive is one of the highlights and symbolises the best of fungi engineering in India when considering the evolution of local, particularly rural, means of transportation in India. Nivedita spearheaded the conceptualization of design of both the space and the product deployed across the three floors."}
          </Text>
        </View>

        {/* JANARR HOTEL */}
        <View style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 11, fontWeight: "bold", marginBottom: 4, color: "#000" }}>
            {pg.sections?.janarrHotel?.title || "Janarr, Le Meridien, New Delhi"}
          </Text>
          <Text style={{ fontSize: 10, lineHeight: 1.3, color: "#000", whiteSpace: "pre-wrap" }}>
            {pg.sections?.janarrHotel?.content || "Conceived to draw focus towards the bar-entrance in a busy hotel atrium, this light-air installation drew on the idea of infinity and multiplicity. Nivedita conceived and directed the design, engineering and prototyping of this instal and directed the team in the production, installation and commissioning. It features a transparent semi-circular honeycombed structure created out of stacking 300 mirrors, acrylic cubes with programmed lights placed against the existing black glass façade of the atrium, the semicircular form reflects in the mirror and completes the entire circle, keeping true to its name. The negative of a doorway lintel was carved out of the structure, creating a sense of architectural wonder."}
          </Text>
        </View>

        {/* SEPARATOR LINE */}
        <View
          style={{
            height: 0.5,
            backgroundColor: "#000",
            marginTop: 10,
            marginBottom: 20,
            width: "100%",
          }}
        />

        {/* TWO COLUMN LAYOUT - AWARDS LEFT, PUBLICATIONS RIGHT */}
        <View style={{ flexDirection: "row", width: "100%", gap: 30 }}>
          {/* LEFT COLUMN - AWARDS */}
          <View style={{ width: "50%" }}>
            <Text style={{ fontSize: 11, fontWeight: "bold", marginBottom: 10, textDecoration: "underline", color: "#000" }}>
              Awards Received:
            </Text>
            {pg.sections?.awards?.map((award, idx) => (
              <View key={idx} style={{ marginBottom: 8, flexDirection: "row" }}>
                <Text style={{ width: 12, fontSize: 9, fontWeight: "bold", paddingTop: 1 }}>•</Text>
                <Text style={{ flex: 1, fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap", color: "#000" }}>
                  {award}
                </Text>
              </View>
            ))}
          </View>

          {/* RIGHT COLUMN - PUBLICATIONS */}
          <View style={{ width: "50%" }}>
            <Text style={{ fontSize: 11, fontWeight: "bold", marginBottom: 10, textDecoration: "underline", color: "#000" }}>
              Publications:
            </Text>
            {pg.sections?.publications?.map((pub, idx) => (
              <View key={idx} style={{ marginBottom: 8, flexDirection: "row" }}>
                <Text style={{ width: 12, fontSize: 9, fontWeight: "bold", paddingTop: 1 }}>•</Text>
                <Text style={{ flex: 1, fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap", color: "#000" }}>
                  {pub}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 10, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 10, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 29 – ANDRE PAUL TAMMES PROFILE PAGE (COMPACT ONE-PAGE VERSION)
if (pg.type === "paul-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - COMPACT */}
      <View style={{ marginTop: 80, fontSize: 11, lineHeight: 1.3 }}>
        {/* NAME & DESIGNATION */}
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 2 }}>
          {pg.name || "Andre Paul Tammes"}
        </Text>
        <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 8 }}>
          {pg.designation || "Development Director"}
        </Text>

        {/* HORIZONTAL LINE */}
        <View
          style={{
            height: 0.5,
            backgroundColor: "#000",
            marginBottom: 8,
          }}
        />

        {/* TWO-COLUMN LAYOUT */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {/* LEFT COLUMN (68%) */}
          <View style={{ width: "68%" }}>
            {/* BASIC INFO */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Date of Birth: </Text>
                {pg.dateOfBirth || "6/12/1943"}
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Nationality: </Text>
                {pg.nationality || "Australian"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* MEMBERSHIPS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Membership of Professional Associations:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.memberships || "International Association of Lighting Designers (IALD) President 2002-2009, Corporate Memoirs, Past Voice President & Member and author, Commission Internationale de l'Eclairage (CIE) Technical Committee 5.21 responsible for clarifying 'A Guide to Urban Lighting Master Planning Vice President, Commission' in accordance with the 'Eclairage (CIE) Australia National Committee 2014–2015 Member of steering group responsible for founding the Lighting Centre of Excellence in Australian Society of Light & Lighting (UK); member Society of Theatre Consultants (UK); member"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* EMPLOYMENT RECORD */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Employment Record:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.employment || `2014 – Present: Delegated by: Melbourne
2015 – 2016: Independent Manager – Lighting Editor
1998 – 2014: University of Sydney – Occasional Lighting Teacher
1984 – 2000: Battist School of the Bull Environment, University College London – Visiting Professor, Lighting
1984: Founded Lighting Design Partnerships
1984 – 2012: Managing and Founding Director in UK, Australia and Singapore
1971 – 1986: Northern Light – A Major Entertainment and Arts Industry Services Company, Edinburgh, Scotland – Founder and Managing Director
1970 – 1984: Advising on Design and Specification of Technical Installations for New and Refurbished Theatre Projects – Theatre Consultants
1985 – 1982: Royal Lyceum Theatre Company, Edinburgh, Scotland – Resident Production Lighting Designer`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* URBAN LIGHTING PLANNING PROJECTS */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1, color: "#000" }}>
                Urban lighting planning
              </Text>
              {pg.urbanProjects?.map((project, idx) => (
                <View key={idx} style={{ flexDirection: "row", marginBottom: 1 }}>
                  <Text style={{ width: 12, fontSize: 8, fontWeight: "bold", paddingTop: 1 }}>•</Text>
                  <Text style={{ flex: 1, fontSize: 8.5, lineHeight: 1.1, color: "#000" }}>
                    {project}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* RIGHT COLUMN (32%) */}
          <View style={{ width: "32%" }}>
            {/* PROFILE IMAGE */}
            <Image
              src={pg.profileImage || "/paul.png"}
              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 4,
                marginBottom: 10,
              }}
            />

            {/* COUNTRIES OF WORK EXPERIENCE */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Countries of Work Experience:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.countries || "Dubai, United Kingdom, Australia, Malaysia, South Korea, Dubai, New Zealand, Taiwan"}
              </Text>
            </View>

            {/* LANGUAGES */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Languages:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.languages || "English: Fluent"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 8,
              }}
            />

            {/* ARTS PROJECTS */}
            <View style={{ marginBottom: 8 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1, color: "#000" }}>
                Arts
              </Text>
              {pg.artsProjects?.map((project, idx) => (
                <View key={idx} style={{ flexDirection: "row", marginBottom: 1 }}>
                  <Text style={{ width: 12, fontSize: 8, fontWeight: "bold", paddingTop: 1 }}>•</Text>
                  <Text style={{ flex: 1, fontSize: 8.5, lineHeight: 1.1, color: "#000" }}>
                    {project}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 10, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 10, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
if (pg.type === "page-30") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO - SMALLER */}
      <Image src="/dmlogo.png" style={{ 
        position: "absolute", 
        top: 20, 
        left: 20, 
        width: 100 
      }} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER - SMALLER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 8, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - ULTRA COMPACT */}
      <View style={{ 
        marginTop: 60,  // Start higher
        fontSize: 8,    // VERY small font
        lineHeight: 1.1, // Extremely tight
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 15         // Minimal gap
      }}>
        {/* LEFT COLUMN */}
        <View style={{ width: "48%" }}>
          <Text style={{ 
            fontSize: 8, 
            lineHeight: 1.1,
            color: "#000", 
            whiteSpace: "pre-wrap" 
          }}>
            {pg.leftContent}
          </Text>
        </View>

        {/* RIGHT COLUMN */}
        <View style={{ width: "48%" }}>
          <Text style={{ 
            fontSize: 8, 
            lineHeight: 1.1,
            color: "#000", 
            whiteSpace: "pre-wrap" 
          }}>
            {pg.rightContent}
          </Text>
        </View>
      </View>

      {/* FOOTER NOTES - MICRO SIZE */}
      <View style={{
        position: "absolute",
        bottom: 50,
        left: 40,
        right: 40,
        borderTopWidth: 0.5,
        borderTopColor: "#ccc",
        paddingTop: 4,
      }}>
        <Text style={{ 
          fontSize: 7.5,      // Micro font
          lineHeight: 1.1,    // Super tight
          color: "#000", 
          whiteSpace: "pre-wrap" 
        }}>
          {pg.footerNotes || ""}
        </Text>
      </View>

      {/* FOOTERS - MICRO SIZE */}
      <Text style={{ 
        position: "absolute", 
        bottom: 25, 
        left: 40, 
        fontSize: 8, 
        color: "#000" 
      }}>
        {project.name}
      </Text>
      <Text style={{ 
        position: "absolute", 
        bottom: 25, 
        right: 40, 
        fontSize: 8, 
        textAlign: "right", 
        color: "#000" 
      }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 31 – BHARTI CHHABRA EXECUTIVE DIRECTOR PAGE (COMPACT ONE-PAGE VERSION)
if (pg.type === "bharti-page") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - COMPACT */}
      <View style={{ marginTop: 60, fontSize: 11, lineHeight: 1.3 }}>
        {/* NAME & DESIGNATION - MOVED HIGHER */}
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 2 }}>
          {pg.name || "Bharti Chhabra"}
        </Text>
        <Text style={{ fontSize: 14, fontWeight: "600", marginBottom: 6 }}>
          {pg.designation || "Executive Director"}
        </Text>

        

        {/* TWO-COLUMN LAYOUT */}
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {/* LEFT COLUMN (68%) */}
          <View style={{ width: "68%" }}>
            {/* BASIC INFO */}
            <View style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Date of Birth: </Text>
                {pg.dateOfBirth || "15/09/1967"}
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                <Text style={{ fontWeight: "bold" }}>Nationality: </Text>
                {pg.nationality || "Indian"}
              </Text>
            </View>

            

            {/* EDUCATION */}
            <View style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Education:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.education || `Indian Institute of Technology, Roorkee, Bachelor of Architecture, 1981
Indian Institute of Management, Kolkata, 2015
Master of Business Administration (SMP)
Indian Institute of Management, Kozhukode, 2021
Advanced Operations Management and Analytics
Harvard Business School Online, 2022
Strategic Execution`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 4,
              }}
            />

            {/* MEMBERSHIPS */}
            <View style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Membership of Professional Associations:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2, whiteSpace: "pre-wrap" }}>
                {pg.memberships || `Council of Architecture, India
Affiliate of the International Association of Lighting Designers
Member – Project Management Institute PMI`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 4,
              }}
            />

            {/* EMPLOYMENT RECORD */}
            <View style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Employment Record:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.employment || `2023 - Phoenix Design Matrix, New Delhi, Bengaluru, Sydney, Dubai – Executive Director
2008 - 2022: Debate Group, Executive Director – India
2003 - 2006: Light Sound Images System Private Limited – Manager, Lighting Solutions
2000 - 2003: Module 3 Architects - Director
1997 - 2000: Thorn Lighting India - Manager
1991 - 1993: P.G. Patik & Associates, Architect`}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 4,
              }}
            />

            {/* HOSPITALITY PROJECTS */}
            <View style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Projects Associated with Hospitality:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.hospitalityProjects || `Ritz Carlton Hotel, Bengaluru
Oberoi Sukh Vilas, Chandigarh
Intercontinental Resorts, Chennai
Grand Hyatt, Goa
WV Marriott, New Delhi
Pullman, New Delhi
Park, Kolkata
Weston, Raitkash
Shangri-La, Bengaluru
Four Seasons, Bengaluru
Taj Vivaran, Gurgaon
Crowne Plaza, Nokia
Hole Sahara Site, Mumbai
The Triton, Gurgaon
Westin, Gurgaon
Pro Lelli- Great Eastern, Kolkata
Courtyard Marriott, Faridabad
Jaypeg Palace Hotel, Agra
Hole Sahara Site, Mumbai
Isla Hyatt, Hyderabad
Oualia Restaurant, Mumbai
Treatin, Gubu
Oberoi Udaivilas, Udaipur`}
              </Text>
            </View>
          </View>

          {/* RIGHT COLUMN (32%) - IMAGE POSITIONED HIGHER */}
          <View style={{ width: "32%" }}>
            {/* PROFILE IMAGE - MOVED HIGHER */}
            <Image
              src={pg.profileImage || "/bharti.png"}
              style={{
                width: "100%",
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 3,
                marginBottom: 8,
              }}
            />

            {/* COUNTRIES OF WORK EXPERIENCE */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Countries of Work Experience:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.countries || "India"}
              </Text>
            </View>

            {/* LANGUAGES */}
            <View style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Languages:
              </Text>
              <Text style={{ fontSize: 9, lineHeight: 1.2 }}>
                {pg.languages || "English: Fluent; Hindi: Fluent"}
              </Text>
            </View>

            {/* HORIZONTAL LINE */}
            <View
              style={{
                height: 0.5,
                backgroundColor: "#000",
                marginVertical: 6,
              }}
            />

            {/* RESIDENTIAL PROJECTS */}
            <View style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 9, fontWeight: "bold", marginBottom: 1 }}>
                Residential:
              </Text>
              <Text style={{ fontSize: 8.5, lineHeight: 1.1, whiteSpace: "pre-wrap" }}>
                {pg.residentialProjects || `Embassy Boulevard, Bengaluru
Lodha World One, Mumbai
Atmosphere IP Forum, Kolkata
Prestige White Meadows, Bengaluru
DLT Magnolias, New Delhi
DLP Cannibals, New Delhi
Conscient House, Goa
Lodha Baltimore, Mumbai
Island City Centre, Mumbai
Embassy Lake Terracos, Bengaluru
Prestige Penminkehare, Bangaluru
Grande Windsor, Mumbai
Lodha Belisterno, Mumbai
United Cities, Gurgaon
Goebel Summit, Gurgaon
Sobhu developers' private residence, Bengaluru
Karma Laketlands, Gurgaon
Embassy Grove, Bengaluru
Wallace Fortuna, Mumbai
Lodha Supremus, Mumbai
Lakesher Development, Bengaluru
Lodha Belemonop, Pune
Paramount Villas, Nokia
Adarsh Developer's private residence, Bengaluru`}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ position: "absolute", bottom: 30, left: 40, fontSize: 10, color: "#000" }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ position: "absolute", bottom: 30, right: 40, fontSize: 10, textAlign: "right", color: "#000" }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// PAGE 32 – Two Column Projects List Page (ULTRA COMPACT SINGLE PAGE)
if (pg.type === "page-32") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image src="/dmlogo.png" style={styles.pageLogo} />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 8, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - ULTRA COMPACT TWO COLUMNS */}
      <View style={{ 
        marginTop: 60,  // Start higher
        fontSize: 7.5,  // Very small font
        lineHeight: 1.1, // Extremely tight line height
        flexDirection: "row", 
        justifyContent: "space-between",
        gap: 20         // Minimal gap between columns
      }}>
        {/* LEFT COLUMN */}
        <View style={{ width: "48%" }}>
          <Text style={{ 
            fontSize: 9.8, 
            lineHeight: 1.1,
            color: "#000", 
            whiteSpace: "pre-wrap" 
          }}>
            {pg.leftContent}
          </Text>
        </View>

        {/* RIGHT COLUMN */}
        <View style={{ width: "48%" }}>
          <Text style={{ 
            fontSize: 9.8, 
            lineHeight: 1.1,
            color: "#000", 
            whiteSpace: "pre-wrap" 
          }}>
            {pg.rightContent}
          </Text>
        </View>
      </View>

      {/* FOOTER LEFT - VERY SMALL */}
      <Text style={{ 
        position: "absolute", 
        bottom: 20,  // Moved up to make more room
        left: 40, 
        fontSize: 8, 
        color: "#000" 
      }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT - VERY SMALL */}
      <Text style={{ 
        position: "absolute", 
        bottom: 20,  // Moved up to make more room
        right: 40, 
        fontSize: 8, 
        textAlign: "right", 
        color: "#000" 
      }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
// Add this case in your renderPage function, after the page-32 case
if (pg.type === "page-33") {
  return (
    <Page key={index} size="A4" style={styles.page}>
      {/* TOP-LEFT LOGO */}
      <Image 
        src="/dmlogo.png" 
        style={{
          width: 140,
          position: "absolute",
          top: 20,
          left: 20
        }}
      />

      {/* TOP-RIGHT DATE + DOCUMENT NUMBER */}
      <View
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          textAlign: "right",
        }}
      >
        {project.date && (
          <Text style={{ fontWeight: "bold", fontSize: 10, color: "#000" }}>
            {project.date}
          </Text>
        )}
        {renderDocNumberPDF(index)}
      </View>

      {/* MAIN CONTENT AREA - Contact Information */}
      <View style={{ 
        marginTop: 120,
        width: "100%",
        textAlign: "left",
        fontSize: 12,
        lineHeight: 1.6,
        color: "#000"
      }}>
        {/* Email with special formatting */}
        {pg.content && pg.content.includes('info@designmatrix.in') && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 10 }}>
              Contact Information
            </Text>
            <Text style={{ fontSize: 12, marginBottom: 8 }}>
              For inquiries, please contact us at:
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 15 }}>
              <Text style={{ fontSize: 13, fontWeight: "bold" }}>info@</Text>
              <Text style={{ fontSize: 13, fontWeight: "bold", color: "#FF6B00" }}>
                designmatrix.in
              </Text>
            </View>
          </View>
        )}

        {/* Social Media */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 8 }}>
            Connect with us:
          </Text>
          <Text style={{ fontSize: 12, marginBottom: 4 }}>
            company/designmatrix
          </Text>
          <Text style={{ fontSize: 12 }}>
            studio_designmatrix
          </Text>
        </View>

        {/* Office Locations */}
        <View style={{ marginBottom: 25 }}>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 10 }}>
            Our Offices:
          </Text>
          
          {/* Delhi */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 4 }}>
              Delhi:
            </Text>
            <Text style={{ fontSize: 11, lineHeight: 1.4 }}>
              3rd floor, bhandi apartment.{"\n"}
              5, loc. roadway, new dollar – 110 062{"\n"}
              Landline No: +91 11 4182 7115
            </Text>
          </View>

          {/* Bangalore */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 4 }}>
              Bangalore:
            </Text>
            <Text style={{ fontSize: 11, lineHeight: 1.4 }}>
              Plot No 74E, Electronic City{"\n"}
              Phase 1, Near Wipro Gate 4{"\n"}
              Bengaluru 560100
            </Text>
          </View>

          {/* Dubai */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 4 }}>
              Dubai:
            </Text>
            <Text style={{ fontSize: 11, lineHeight: 1.4 }}>
              Kushan{"\n"}
              18 Bhabhi Bashid Tower{"\n"}
              Dubai World Trade Centre, United Arab Emirates
            </Text>
          </View>

          {/* Sydney */}
          <View style={{ marginBottom: 15 }}>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 4 }}>
              Sydney:
            </Text>
            <Text style={{ fontSize: 11, lineHeight: 1.4 }}>
              Unit 24{"\n"}
              26 Raghav Street{"\n"}
              Nguyen KPM 2088{"\n"}
              Australia
            </Text>
          </View>
        </View>
      </View>

      {/* FOOTER LEFT */}
      <Text style={{ 
        position: "absolute", 
        bottom: 30, 
        left: 40, 
        fontSize: 10, 
        color: "#000" 
      }}>
        {project.name}
      </Text>

      {/* FOOTER RIGHT */}
      <Text style={{ 
        position: "absolute", 
        bottom: 30, 
        right: 40, 
        fontSize: 10, 
        textAlign: "right", 
        color: "#000" 
      }}>
        Lighting Design Service Proposal
      </Text>
    </Page>
  );
}
    return null;
  };
  

  const renderPDF = () => <Document>{(data.pages || []).map((pg, idx) => renderPage(pg, idx))}</Document>;

  const handleDownload = async () => {
    const blob = await pdf(renderPDF()).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Document.pdf";
    a.click();
  };

  const handlePrint = async () => {
    const blob = await pdf(renderPDF()).toBlob();
    const url = URL.createObjectURL(blob);
    window.open(url);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>PDF View</h2>

      <button onClick={handleDownload} style={{ marginRight: 10 }}>
        Download PDF
      </button>
      <button onClick={handlePrint}>Print PDF</button>

      <div style={{ height: "90vh", marginTop: 20 }}>
        <PDFViewer width="100%" height="100%">
          {renderPDF()}
        </PDFViewer>
      </div>
    </div>
  );
}

export default PDFView;