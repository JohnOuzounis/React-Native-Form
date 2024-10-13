# Input

The `Input` component is a customizable `text` input field that allows users to enter and edit text. It is commonly used in forms to collect user input.

## Props

The `Input` component accepts the following props:

- **`name`** (required): A string that serves as the identifier for the input. It is used for accessibility purposes and should be unique within the form.

- **`label`**: The label displayed above the field.

- **`required`**: if true displays a `*` next to label.

- **`styles`**: An object to apply styles. Is should contain the following keys `label`, `input`, `error`.

- **`...props`**: Any additional props to customize the input, such as `placeholder`, `multiline`, `defaultValue` or `secureTextEntry`.

## Usage in Form Component

Here's an example of how to use the `Input` component within the `Form` component:

```javascript
import React, { useRef } from "react";
import { View, Button, StyleSheet } from "react-native";
import Form from "../components/Form"; // Path to your Form component

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f0f0",
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
    backgroundColor: "white",
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
});

export default function App() {
  const formRef = useRef();

  const handleSubmit = () => {
    if (formRef.current) {
      const formData = formRef.current.getFormData();
      console.log(formData);
    }
  };

  const options = [
    {
      type: "container",
      children: [
        {
          type: "label",
          label: "Username:",
          style: styles.label,
        },
        {
          type: "input",
          defaultValue: "",
          placeholder: "Enter your username",
          style: styles.input,
        },
      ],
    },
    {
      type: "container",
      children: [
        {
          type: "label",
          label: "Email:",
          style: styles.label,
        },
        {
          type: "input",
          name: "emailInput",
          defaultValue: "",
          placeholder: "Enter your email",
          style: styles.input,
        },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <Form ref={formRef} options={options} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
```
