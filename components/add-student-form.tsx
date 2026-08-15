import React, { useEffect, useState } from "react";
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import FormField from "./form-field";
import { Student } from "../data/students";


interface AddStudentFormProps {
  onSubmitSuccess: (student: Student) => void;
  onCancel: () => void;
  studentToEdit?: Student;
}

interface FormData {
  name: string;
  studentId: string;
  department: string;
  email: string;
  bio: string;
  skillsText: string;
}

function validateForm(data: FormData) {
  const newErrors: {
    name?: string;
    email?: string;
    studentId?: string;
    department?: string;
    bio?: string;
  } = {};

  if (data.name.trim().length === 0) {
    newErrors.name = "Name is required.";
  } else if (data.name.trim().length < 3) {
    newErrors.name = "Name must be at least 3 characters.";
  }

  const idPattern = /^\d{2}-\d{5}-\d$/;

  if (data.studentId.trim().length === 0) {
    newErrors.studentId = "Student ID is required.";
  } else if (!idPattern.test(data.studentId.trim())) {
    newErrors.studentId =
      "Format must be NN-NNNNN-N (e.g. 22-12345-1).";
  }

  if (data.department.trim().length === 0) {
    newErrors.department = "Department is required.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (data.email.trim().length === 0) {
  newErrors.email = "Email is required.";
} else if (!emailPattern.test(data.email.trim())) {
  newErrors.email = "Enter a valid email address.";
}

  if (data.bio.trim().length === 0) {
    newErrors.bio = "Bio is required.";
  } else if (data.bio.trim().length < 10) {
    newErrors.bio = "Bio must be at least 10 characters.";
  }

  return newErrors;
}

export default function AddStudentForm({
  onSubmitSuccess,
  onCancel,
  studentToEdit,
}: AddStudentFormProps) {
  
const [formData, setFormData] = useState<FormData>({
  name: studentToEdit?.name ?? "",
  studentId: studentToEdit?.studentId ?? "",
  department: studentToEdit?.department ?? "",
  email: "",
  bio: studentToEdit?.bio ?? "",
  skillsText: studentToEdit?.skills.join(", ") ?? "",
});
  const [errors, setErrors] = useState<{
    name?: string;
    studentId?: string;
    department?: string;
    email?: string;
    bio?: string;
    skillsText?: string;
  }>({});

  const [touched, setTouched] = useState<
  Partial<Record<keyof FormData, boolean>>
>({});

const [isSubmitting, setIsSubmitting] = useState(false);

const [submitAttempted, setSubmitAttempted] = useState(false);
const markTouched = (field: keyof FormData) => {
  setTouched((prev) => ({ ...prev, [field]: true }));
};
const [submitTrigger, setSubmitTrigger] = useState(false);
const getFieldError = (field: keyof typeof errors) => {
  return touched[field] || submitAttempted
    ? errors[field]
    : undefined;
};
  const updateField = (
  field: keyof FormData,
  value: string
) => {
  setFormData((prev) => ({
    ...prev,
    [field]: value,
  }));

  setTouched((prev) => ({
    ...prev,
    [field]: true,
  }));
};

  useEffect(() => {
  const newErrors = validateForm(formData);
  setErrors(newErrors);
}, [formData]);

useEffect(() => {
  if (!submitTrigger) return;

  setIsSubmitting(true);

  const timeoutId = setTimeout(() => {
    setIsSubmitting(false);
    setSubmitTrigger(false);
  }, 1500);

  return () => clearTimeout(timeoutId);
}, [submitTrigger]);

const isFormValid =
  Object.keys(errors).length === 0 &&
  formData.name.length > 0 &&
  formData.studentId.length > 0;

 const handleCancelPress = () => {
  const hasData = Object.values(formData).some(
    (value) => value.trim().length > 0
  );

  if (!hasData) {
    onCancel();
    return;
  }

  Alert.alert(
    "Discard changes?",
    "Are you sure you want to discard this form?",
    [
      {
        text: "Keep Editing",
        style: "cancel",
      },
      {
        text: "Discard",
        style: "destructive",
        onPress: onCancel,
      },
    ]
  );
};

const handleSubmitPress = () => {
  setTouched((prev) => ({
    ...prev,
    name: true,
    studentId: true,
    department: true,
    bio: true,
  }));
  const handleCancelPress = () => {
  const hasData = Object.values(formData).some(
    (value) => value.trim().length > 0
  );

  if (!hasData) {
    onCancel();
    return;
  }

  Alert.alert(
    "Discard changes?",
    "Are you sure you want to discard this form?",
    [
      {
        text: "Keep Editing",
        style: "cancel",
      },
      {
        text: "Discard",
        style: "destructive",
        onPress: onCancel,
      },
    ]
  );
};
  setSubmitAttempted(true);

  if (isFormValid) {
    setIsSubmitting(true);
    setSubmitTrigger(true);
  }
};

return (

  
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Student</Text>

      <View>
        <FormField
          label="Full Name"
          value={formData.name}
          onChangeText={(text) => updateField("name", text)}
          onBlur={() => markTouched("name")}
          placeholder="Enter full name"
          error={getFieldError("name")}
        />

        <FormField
          label="Student ID"
          value={formData.studentId}
          onChangeText={(text) =>
            updateField("studentId", text)
          }
          onBlur={() => markTouched("studentId")}
          placeholder="Enter student ID"
          autoCapitalize="none"
          error={getFieldError("studentId")}
        />

        <FormField
          label="Department"
          value={formData.department}
          onChangeText={(text) =>
            updateField("department", text)
          }
          onBlur={() => markTouched("department")}
          placeholder="Enter department"
          error={getFieldError("department")}
        />

        <FormField
  label="Email"
  value={formData.email}
  onChangeText={(text) => updateField("email", text)}
  onBlur={() => markTouched("email")}
  placeholder="example@email.com"
  autoCapitalize="none"
  error={getFieldError("email")}
/>

        <FormField
          label="Bio"
          value={formData.bio}
          onChangeText={(text) => updateField("bio", text)}
          onBlur={() => markTouched("bio")}
          placeholder="Tell us about the student"
          multiline
          error={getFieldError("bio")}
          maxLength={200}
        />

        <Text
  style={[
    styles.characterCount,
    formData.bio.length > 200 && styles.characterCountError,
  ]}
>
  {formData.bio.length} / 200 characters
</Text>

        <Text style={styles.characterCount}>
  {formData.bio.length}/500
</Text>

        <FormField
          label="Skills"
          value={formData.skillsText}
          onChangeText={(text) =>
            updateField("skillsText", text)
          }
          onBlur={() => markTouched("skillsText")}
          placeholder="e.g. React Native, Python, Java"
          error={errors.skillsText}
        />
        <Pressable
  style={styles.cancelButton}
  onPress={handleCancelPress}
  disabled={isSubmitting}
>
  <Text style={styles.cancelButtonText}>Cancel</Text>
</Pressable>
        <Pressable
  style={[
    styles.submitButton,
    (!isFormValid || isSubmitting) && styles.submitButtonDisabled,
  ]}
  disabled={!isFormValid || isSubmitting}
  onPress={handleSubmitPress}
>
  <Text style={styles.submitButtonText}>
    {isSubmitting ? "Submitting..." : "Add Student"}
  </Text>
</Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0D1F4E",
    marginBottom: 20,
  },

  submitButton: {
  backgroundColor: "#0D9488",
  borderRadius: 10,
  paddingVertical: 13,
  alignItems: "center",
  marginTop: 4,
},

cancelButton: {
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: "center",
  marginBottom: 12,
  borderWidth: 1,
  borderColor: "#D1D5DB",
},

cancelButtonText: {
  fontSize: 16,
  fontWeight: "600",
  color: "#374151",
},

submitButtonDisabled: {
  opacity: 0.5,
},

submitButtonText: {
  color: "#FFFFFF",
  fontSize: 14,
  fontWeight: "700",
},
characterCount: {
  fontSize: 12,
  color: "#94A3B8",
  textAlign: "right",
  marginTop: 4,
  marginRight: 4,
},


characterCountError: {
  color: "#DC2626",
},
});