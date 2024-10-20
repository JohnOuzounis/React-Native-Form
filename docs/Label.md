# Label

The `Label` component is used to display a text label.

## Props

The `Label` component accepts the following props:

- **`label`** (required): The text to be displayed as the label.
- **`props`**: Any additional props to customize the label, such as `style`.

## Usage

Here's an example of how to use the `Label` component:

```javascript
import React, { useRef } from "react";
import { View, Button, StyleSheet } from "react-native";
import Form from "../components/Form"; // Path to your Form component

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
          type: "text",
          name: "username",
          placeholder: "Enter your username",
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
          type: "text",
          name: "email",
          placeholder: "Enter your email",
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f0f0",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
});
```
