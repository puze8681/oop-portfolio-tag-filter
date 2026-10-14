"use client";

import React from "react";
import { StyleSheet, Text, View } from "@react-pdf/renderer";
import { profile } from "@/data/profile";

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 42,
    right: 42,
    bottom: 18,
    height: 12,
  },
  row: { flexDirection: "row", justifyContent: "space-between" },
  text: {
    fontFamily: "Pretendard",
    fontSize: 7,
    lineHeight: 1.3,
    color: "#64748B",
  },
});

export default function DocumentFooter({
  language,
  label,
}: {
  language: "ko" | "en";
  label: string;
}) {
  return (
    <View
      fixed
      style={styles.container}
      // Fresh text nodes avoid multiplying resolved line heights on pagination passes.
      render={() => (
        <View style={styles.row}>
          <Text style={styles.text}>{profile.name[language]} · {label}</Text>
          <Text
            style={styles.text}
            render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
          />
        </View>
      )}
    />
  );
}
