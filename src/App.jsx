import { QRCodeCanvas } from "qrcode.react";
import {
  PDFDownloadLink,
  Document,
  Page,
  Image,
  StyleSheet,
  Text,
} from "@react-pdf/renderer";

  const urls = [
    "87.192.225.230/isc/isc-ren3-7.0001",
    "87.192.225.230/isc/isc-ren3-7.0002",
    "87.192.225.230/isc/isc-ren3-7.0003",
    "87.192.225.230/isc/isc-ren3-7.0004",
    "87.192.225.230/isc/isc-ren3-7.0005",
    "87.192.225.230/isc/isc-ren3-7.0006",
    "87.192.225.230/isc/isc-ren3-7.0007",
    "87.192.225.230/isc/isc-ren3-7.0008",
    "87.192.225.230/isc/isc-ren3-7.0009",
    "87.192.225.230/isc/isc-ren3-7.0010",
    "87.192.225.230/isc/isc-ren3-7.0011",
    "87.192.225.230/isc/isc-ren3-7.0012",
    "87.192.225.230/isc/isc-ren3-7.0013",
    "87.192.225.230/isc/isc-ren3-7.0014",
    "87.192.225.230/isc/isc-ren3-7.0015",
    "87.192.225.230/isc/isc-ren3-7.0016",
    "87.192.225.230/isc/isc-ren3-7.0017",
    "87.192.225.230/isc/isc-ren3-7.0018",
    "87.192.225.230/isc/isc-ren3-7.0019",
  ];

const styles = StyleSheet.create({
  page: {
    padding: 20,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  qrImage: { width: 200, height: 200, marginBottom: 10 },
  qrText: { fontSize: 14, textAlign: "center" },
});

function App() {
  // QR ustiga bosilganda PDF yaratadigan funksiya
  const QRtoPDF = (url) => {
    const PDFDocument = () => (
      <Document>
        <Page size="A4" style={styles.page}>
          <Image
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://${url}`}
            style={styles.qrImage}
          />
          <Text style={styles.qrText}>{url.split("/")[2]}</Text>
        </Page>
      </Document>
    );

    return (
      <PDFDownloadLink
        document={<PDFDocument />}
        fileName={`${url.split("/")[2]}.pdf`}
      >
        {({ loading }) => (loading ? "Yuklanmoqda..." : "PDF yuklab olish")}
      </PDFDownloadLink>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        padding: "20px",
      }}
    >
      {urls.map((url) => (
        <div key={url} style={{ textAlign: "center" }}>
          {/* QR ko‘rinishi */}
          <QRCodeCanvas
            value={`https://${url}`}
            size={150}
            level="H"
            includeMargin={true}
            bgColor="#ffffff"
            fgColor="#000000"
          />
          <p style={{ margin: "5px 0" }}>{url.split("/")[2]}</p>

          {/* PDF yuklab olish tugmasi */}
          {QRtoPDF(url)}
        </div>
      ))}
    </div>
  );
}

export default App;
