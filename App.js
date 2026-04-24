import React from "react";
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { useForm, Controller } from "react-hook-form";

// Simple Back Button Component
const BackButton = () => {
  return (
    <TouchableOpacity style={styles.backButton}>
      <Text style={styles.backButtonText}>Back</Text>
    </TouchableOpacity>
  );
};

// Color Constants
const colors = {
  primary: "#3498db",
  border: "#ccc",
  error: "red",
  white: "#fff",
};

export default function App() {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      bio: "",
      location: "",
      phone: "",
      address: "",
      email: "",
    },
  });

  // Submit Handler
  const onSubmit = (data) => {
    Alert.alert(
      "Form Submitted",
      `Bio: ${data.bio}\nLocation: ${data.location}\nPhone: ${data.phone}\nAddress: ${data.address}\nEmail: ${data.email}`,
      [{ text: "OK", onPress: () => reset() }]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <BackButton />

        <View style={styles.container}>
          <Text style={styles.header}>Profile Form</Text>

          {/* Bio Input */}
          <Controller
            control={control}
            name="bio"
            rules={{
              required: "Bio is required",
              maxLength: {
                value: 5,
                message: "Bio cannot exceed 5 characters",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Bio</Text>
                <TextInput
                  style={[styles.input, styles.multilineInput]}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Write your bio here..."
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
                {errors.bio && (
                  <Text style={styles.errorText}>{errors.bio.message}</Text>
                )}
              </View>
            )}
          />

          {/* Location Input */}
          <Controller
            control={control}
            name="location"
            rules={{
              required: "Location is required",
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Location</Text>
                <TextInput
                  style={styles.input}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Enter your location"
                />
                {errors.location && (
                  <Text style={styles.errorText}>
                    {errors.location.message}
                  </Text>
                )}
              </View>
            )}
          />

          {/* Phone Number Input */}
          <Controller
            control={control}
            name="phone"
            rules={{
              required: "Phone number is required",
              validate: {
                startsWithPH: (value) =>
                  value.startsWith("+63") || "Phone number must start with +63",
                isValidLength: (value) => {
                  const digits = value.replace("+63", "").replace(/\D/g, "");
                  return digits.length === 10 || "Phone number must have 10 digits after +63";
                },
                ninthDigit: (value) => {
                  const digits = value.replace("+63", "").replace(/\D/g, "");
                  return digits.startsWith("9") || "Number after +63 must start with 9";
                },
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.phoneRow}>
                  <View style={styles.phonePrefix}>
                    <Text style={styles.phonePrefixText}>+63</Text>
                  </View>
                  <TextInput
                    style={[styles.input, styles.phoneInput]}
                    onBlur={onBlur}
                    onChangeText={(text) => {
                      const digits = text.replace(/\D/g, "");
                      onChange("+63" + digits);
                    }}
                    value={value.replace("+63", "")}
                    placeholder="9XXXXXXXXX"
                    keyboardType="phone-pad"
                    maxLength={10}
                  />
                </View>
                {errors.phone && (
                  <Text style={styles.errorText}>{errors.phone.message}</Text>
                )}
              </View>
            )}
          />

          {/* Address Input */}
          <Controller
            control={control}
            name="address"
            rules={{
              required: "Address is required",
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Address</Text>
                <TextInput
                  style={styles.input}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="Enter your address"
                />
                {errors.address && (
                  <Text style={styles.errorText}>{errors.address.message}</Text>
                )}
              </View>
            )}
          />

          {/* Email Input */}
          <Controller
            control={control}
            name="email"
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email (e.g. myemail@gmail.com)",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  placeholder="myemail@gmail.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {errors.email && (
                  <Text style={styles.errorText}>{errors.email.message}</Text>
                )}
              </View>
            )}
          />

          {/* Submit Button */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingVertical: 40,
    paddingHorizontal: 16,
  },
  container: {
    flex: 1,
  },
  backButton: {
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  backButtonText: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "600",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  multilineInput: {
    height: 100,
  },
  errorText: {
    color: colors.error,
    marginTop: 6,
    fontSize: 13,
  },
  submitButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  phonePrefix: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRightWidth: 0,
    padding: 12,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: "#f0f0f0",
  },
  phonePrefixText: {
    fontSize: 16,
    color: "#333",
  },
  phoneInput: {
    flex: 1,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
});