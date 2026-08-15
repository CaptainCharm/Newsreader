import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Student } from "../data/students";

interface StudentItemProps {
  student: Student;
  onPress: () => void;
}

export default function StudentItem({
  student,
  onPress,
}: StudentItemProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={{ uri: student.avatar }} style={styles.avatar} />

      <View style={styles.info}>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.department}>{student.department}</Text>
        <Text style={styles.studentId}>{student.studentId}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#172554",
  },

  department: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },

  studentId: {
    fontSize: 13,
    color: "#0f766e",
    marginTop: 3,
  },
});