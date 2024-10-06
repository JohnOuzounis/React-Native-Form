# Container Component

The `Container` component is a layout component used to group related elements together in a structured manner. In the context of the `Form` component, it allows you to organize multiple form fields and their labels, providing a clean and coherent layout. This component can be styled and customized, making it a flexible choice for organizing user interface elements in React Native applications.

## Purpose

- **Organization**: Helps group related inputs and labels together, making it easier for users to understand the form structure.
- **Styling**: Enables custom styling to enhance the visual appearance of grouped elements.
- **Flexibility**: Can contain various components, such as text inputs, checkboxes, switches, and more.

## Props

The `Component` component accepts the following props:

1. **`style`** (required): Custom styles object to apply to the Container component
2. **`children`** (required): An array of child components that the Container will render.

## Example

Here's an example demonstrating how to use the `Container` component within the `Form` component:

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
  formContainer: {
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    marginRight: 10,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
    backgroundColor: "white",
    flex: 1,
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
      style: styles.formContainer,
      children: [
        {
          type: "label",
          label: "Name: ",
          style: styles.label,
        },
        {
          type: "text",
          name: "input",
          placeholder: "Enter your name",
          style: styles.input,
        },
      ],
    },
    {
      type: "checkbox",
      name: "agree",
      label: "I agree to the terms and conditions",
    },
    { type: "switch", name: "notifications", label: "Enable notifications" },
    { type: "dropdown", name: "options", options: ["Option 1", "Option 2"] },
  ];

  return (
    <View style={styles.container}>
      <Form ref={formRef} options={options} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
```

### Explanation of the Example

- Form Structure: In the options array, a container type is used to group a label and a text input together. This ensures that the label and the input field are visually associated with each other.

- Children Prop: The children prop of the container allows you to specify what components should be included inside. In this case, it includes a label and a text input.

- Styling: The style prop on the container allows you to apply custom styles, such as margin and padding, to the grouping of components, enhancing the overall layout.
