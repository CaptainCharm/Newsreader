import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import StudentItem from "../components/StudentItem";
import AddStudentForm from "../components/add-student-form";
import StudentDetail from "../components/student-detail";
import { Student, students } from "../data/students";

export default function HomeScreen() {

  const [searchQuery, setSearchQuery] = useState("");

  const [studentList, setStudentList] = useState<Student[]>(students);
  const hasLoadedStudents = useRef(false);

  useEffect(() => {
  const loadStudents = async () => {
    try {
      const savedStudents = await AsyncStorage.getItem("studentList");

      if (savedStudents) {
        setStudentList(JSON.parse(savedStudents));
      }
    } catch (error) {
      console.log("Failed to load students:", error);
    }
  };

  loadStudents().finally(() => {
  hasLoadedStudents.current = true;
});
}, []);
useEffect(() => {
  if (!hasLoadedStudents.current) {
    return;
  }

  AsyncStorage.setItem(
    "studentList",
    JSON.stringify(studentList)
  ).catch((error) => {
    console.log("Failed to save students:", error);
  });
}, [studentList]);
  const [showForm, setShowForm] = useState(false);

  const [selectedStudent, setSelectedStudent] = useState<
  (typeof students)[number] | null
>(null);

const filteredStudents = studentList.filter((student) => {
  const query = searchQuery.toLowerCase();

  return (
    student.name.toLowerCase().includes(query) ||
    student.studentId.toLowerCase().includes(query) ||
    student.department.toLowerCase().includes(query)
  );
});

const handleStudentDeleted = async (studentId: string) => {
  try {
    const updatedStudents = studentList.filter(
      (student) => student.studentId !== studentId
    );

    setStudentList(updatedStudents);

    await AsyncStorage.setItem(
      "studentList",
      JSON.stringify(updatedStudents)
    );

    setSelectedStudent(null);
  } catch (error) {
    console.log("Failed to delete student:", error);
  }
};

const handleStudentAdded = (newStudent: Student) => {
  setStudentList((prev) => [...prev, newStudent]);
  setShowForm(false);
};
if (showForm) {
  return (
    <AddStudentForm
      onSubmitSuccess={handleStudentAdded}
      onCancel={() => setShowForm(false)}
    />
  );
}
if (selectedStudent) {
  return (
    <StudentDetail
  student={selectedStudent}
  onClose={() => setSelectedStudent(null)}
  onEdit={() => {
    setShowForm(true);
  }}
  onDelete={() => handleStudentDeleted(selectedStudent.studentId)}
/>
  );
}
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Directory</Text>

      <Pressable
  style={styles.addButton}
  onPress={() => setShowForm(true)}
>
  <Text style={styles.addButtonText}>+ Add Student</Text>
</Pressable>

      <Text style={styles.subtitle}>
        Find and explore students
      </Text>

      <TextInput
  style={styles.searchInput}
  placeholder="Search students..."
  value={searchQuery}
  onChangeText={setSearchQuery}
/>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <StudentItem
            student={item}
            onPress={() => setSelectedStudent(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No students found.
          </Text>
        }
        contentContainerStyle={styles.listContent}
      />

   
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#172554",
    marginTop: 60,
    marginHorizontal: 20,
  },

  subtitle: {
    fontSize: 15,
    color: "#64748b",
    marginTop: 6,
    marginHorizontal: 20,
    marginBottom: 12,
  },

  listContent: {
    paddingBottom: 20,
  },

  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: "#64748b",
    marginTop: 40,
  },

  searchInput: {
  backgroundColor: "#FFFFFF",
  borderRadius: 12,
  paddingHorizontal: 16,
  paddingVertical: 12,
  fontSize: 16,
  marginTop: 20,
  marginBottom: 16,
  borderWidth: 1,
  borderColor: "#D1D5DB",
},

addButton: {
  backgroundColor: "#1D5DB8",
  paddingVertical: 12,
  paddingHorizontal: 16,
  borderRadius: 10,
  alignItems: "center",
  marginHorizontal: 20,
  marginBottom: 12,
},

addButtonText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},
});