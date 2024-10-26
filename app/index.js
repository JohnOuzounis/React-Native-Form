import { useEffect, useMemo, useRef, useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import Form from "../src/components/Form";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f0f0",
  },
  formContainer: {
    marginBottom: 20,
    gap: 10,
    backgroundColor: "red",

    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    width: "100%",
  },
  input: {
    label: {
      marginRight: 10,
      fontSize: 16,
    },
    input: {
      height: 50,
      borderColor: "#ccc",
      borderWidth: 1,
      borderRadius: 5,
      paddingHorizontal: 10,
      marginBottom: 20,
      fontSize: 16,
      backgroundColor: "#fff",
    },
  },
});

export default function App() {
  const formRef = useRef();
  const [defaultValue, setDefaultValue] = useState(123);

  const handleSubmit = () => {
    if (formRef.current) {
      try {
        const formData = formRef.current.getFormData();
        console.log(formData);
      } catch (error) {}
    }
  };

  const options = useMemo(
    () => [
      {
        type: "multiselect",
        name: "multi",
        title: "Genre",
        placeholder: "select genre",
        options: ["Action", "Fantasy", "Isekai", "Horror"],
      },
      {
        type: "select",
        name: "select",
        title: "Genre",
        placeholder: "select genre",
        options: ["Action", "Fantasy", "Isekai", "Horror"],
      },
      {
        type: "number",
        name: "name",
        title: "asd",
        defaultValue: defaultValue,
      },
    ],
    [defaultValue]
  );

  useEffect(() => {
    setTimeout(() => {
      console.log("changed", defaultValue);
      setDefaultValue(12333);
    }, 2000);
  }, []);

  const validators = {
    required: (value) => {
      if (!value || (Array.isArray(value) && value.length <= 0))
        return "Value cannot be null";
    },
  };

  return (
    <View style={styles.container}>
      <Form ref={formRef} options={options} validators={validators} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
