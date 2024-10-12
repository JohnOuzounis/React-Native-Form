import { useRef } from "react";
import { View, Button, StyleSheet } from "react-native";
import Form from "../src/components/Form";

const styles = StyleSheet.create({
  container: {
    flex: 1, // Use flex to occupy full height and allow proper alignment
    padding: 20,
    backgroundColor: "#f0f0f0", // Light gray background for contrast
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
  label: {
    marginRight: 10,
    fontSize: 16,
  },
  title: {
    marginRight: 10,
    fontSize: 16,
  },
  input: {},
});

export default function App() {
  const formRef = useRef();

  const handleSubmit = () => {
    if (formRef.current) {
      try {
        const formData = formRef.current.getFormData();
        console.log(formData);
      } catch (error) {}
    }
  };

  const options = [
    {
      type: "container",
      style: styles.formContainer,
      children: [
        // {
        //   type: "label",
        //   label: "Name: ",
        //   style: styles.label,
        // },
        {
          type: "text",
          name: "input",
          title: "Name",
          placeholder: "myinput",
          required: true,
          validators: ["required"],
          styles,
        },
        {
          type: "checkbox",
          name: "check",
          title: "Check",
          validators: ["required"],
        },
      ],
    },
    { type: "switch", name: "switch", title: "swit" },
    {
      type: "dropdown",
      name: "drop",
      title: "drop",
      placeholder: "My placeholder",
      items: [{ label: "My Option", value: "option" }],
    },
  ];

  const validators = {
    required: (value) => {
      if (!value) return "Value cannot be null";
    },
  };

  return (
    <View style={styles.container}>
      <Form ref={formRef} options={options} validators={validators} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
