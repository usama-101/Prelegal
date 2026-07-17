import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import type { NdaFormData } from "@/lib/nda-types";
import {
  bracket,
  confidentialityTermText,
  EMPTY_FIELD_PLACEHOLDER,
  getStandardTermsClauses,
  mndaTermText,
  PARTY_FIELD_ROWS,
  SOURCE_ATTRIBUTION,
} from "@/lib/nda-template";

const styles = StyleSheet.create({
  page: {
    paddingVertical: 48,
    paddingHorizontal: 56,
    fontSize: 10,
    lineHeight: 1.5,
  },
  title: {
    fontSize: 16,
    fontWeight: 700,
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 9,
    textAlign: "center",
    color: "#71717a",
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 9,
    fontWeight: 700,
    marginTop: 8,
  },
  paragraph: {
    marginTop: 4,
  },
  clauseHeading: {
    fontWeight: 700,
  },
  table: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#d4d4d8",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#d4d4d8",
  },
  tableCellLabel: {
    width: "25%",
    padding: 4,
    fontWeight: 700,
    borderRightWidth: 1,
    borderColor: "#d4d4d8",
  },
  tableCell: {
    width: "37.5%",
    padding: 4,
    borderRightWidth: 1,
    borderColor: "#d4d4d8",
  },
  tableCellLast: {
    width: "37.5%",
    padding: 4,
  },
  standardTermsTitle: {
    fontSize: 13,
    fontWeight: 700,
    textAlign: "center",
    marginTop: 16,
    marginBottom: 8,
  },
  footer: {
    marginTop: 16,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: "#d4d4d8",
    fontSize: 8,
    color: "#71717a",
  },
});

export default function NdaPdfDocument({ data }: { data: NdaFormData }) {
  const clauses = getStandardTermsClauses(data);

  return (
    <Document title="Mutual Non-Disclosure Agreement">
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.title}>Mutual Non-Disclosure Agreement</Text>
        <Text style={styles.subtitle}>Cover Page</Text>

        <Text style={styles.sectionHeading}>Purpose</Text>
        <Text style={styles.paragraph}>{bracket(data.purpose, "Purpose")}</Text>

        <Text style={styles.sectionHeading}>Effective Date</Text>
        <Text style={styles.paragraph}>
          {bracket(data.effectiveDate, "Effective Date")}
        </Text>

        <Text style={styles.sectionHeading}>MNDA Term</Text>
        <Text style={styles.paragraph}>{mndaTermText(data)}</Text>

        <Text style={styles.sectionHeading}>Term of Confidentiality</Text>
        <Text style={styles.paragraph}>{confidentialityTermText(data)}</Text>

        <Text style={styles.sectionHeading}>Governing Law &amp; Jurisdiction</Text>
        <Text style={styles.paragraph}>
          Governing Law: {bracket(data.governingLaw, "Governing Law")}
        </Text>
        <Text style={styles.paragraph}>
          Jurisdiction: {bracket(data.jurisdiction, "Jurisdiction")}
        </Text>

        {data.modifications.trim() ? (
          <>
            <Text style={styles.sectionHeading}>MNDA Modifications</Text>
            <Text style={styles.paragraph}>{data.modifications}</Text>
          </>
        ) : null}

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.tableCellLabel} />
            <Text style={styles.tableCell}>Party 1</Text>
            <Text style={styles.tableCellLast}>Party 2</Text>
          </View>
          {PARTY_FIELD_ROWS.map(([label, field]) => (
            <View style={styles.tableRow} key={field}>
              <Text style={styles.tableCellLabel}>{label}</Text>
              <Text style={styles.tableCell}>{data.party1[field] || EMPTY_FIELD_PLACEHOLDER}</Text>
              <Text style={styles.tableCellLast}>{data.party2[field] || EMPTY_FIELD_PLACEHOLDER}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.standardTermsTitle}>Standard Terms</Text>
        {clauses.map((clause) => (
          <Text style={styles.paragraph} key={clause.number}>
            <Text style={styles.clauseHeading}>
              {clause.number}. {clause.title}.{" "}
            </Text>
            {clause.body}
          </Text>
        ))}

        <Text style={styles.footer}>{SOURCE_ATTRIBUTION}</Text>
      </Page>
    </Document>
  );
}
