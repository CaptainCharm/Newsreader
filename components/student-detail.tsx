import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Student } from "../data/students";

interface StudentDetailProps {
  student: Student;
  onClose: () => void;
}

export default function StudentDetail({
  student,
  onClose,
}: StudentDetailProps) {
  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
  <Text style={styles.backButtonText}>← Back</Text>
</TouchableOpacity>
      <Text style={styles.name}>{student.name}</Text>

      <Text style={styles.department}>
        {student.department}
      </Text>

      <Text style={styles.idBadge}>
        ID: {student.studentId}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.sectionLabel}>Bio</Text>

      <Text style={styles.bio}>{student.bio}</Text>

      <Text style={styles.sectionLabel}>Skills</Text>

      <View style={styles.skillsRow}>
        {student.skills.map((skill) => (
          <View key={skill} style={styles.skillBadge}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 10,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0D1F4E",
    marginBottom: 4,
  },

  department: {
    fontSize: 13,
    color: "#0D9488",
    marginBottom: 8,
  },

  idBadge: {
    fontSize: 11,
    color: "#0D9488",
    backgroundColor: "#E1F5EE",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 14,
  },

  divider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginBottom: 14,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#94A3B8",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },

  bio: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 20,
    marginBottom: 14,
  },

  skillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  skillBadge: {
    backgroundColor: "#EFF6FF",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },

  skillText: {
    fontSize: 12,
    color: "#1D4ED8",
    fontWeight: "500",
  },

  backButton: {
  marginBottom: 20,
},

backButtonText: {
  fontSize: 16,
  fontWeight: "600",
  color: "#0F766E",
},
});