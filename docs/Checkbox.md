# Checkbox

The `Checkbox` component is a customizable checkbox input that allows users to make binary choices (checked or unchecked). It is commonly used in forms to capture user preferences or selections.

## Props

The `Checkbox` component accepts the following props:

- **`name`** (required): A string that serves as the identifier for the checkbox. It is used for accessibility purposes and should be unique within the form.

- **`title`**: The label displayed next to the field.

- **`styles`**: An object to apply styles. Is should contain the following keys `title`, `check`, `error`.

- **`...props`**: Any additional props to customize the checkbox, such as `disabled`, or `color`.

## Usage

Here's an example of how to use the `Checkbox` component within the `Form` component:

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
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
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
          label: "I agree to the terms and conditions:",
          style: { marginBottom: 10 },
        },
        {
          type: "checkbox",
          style: styles.checkboxContainer,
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
