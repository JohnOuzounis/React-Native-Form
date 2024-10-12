# Dropdown

The `Dropdown` component is a customizable select input that allows users to choose from a list of options. It is ideal for capturing selections where multiple predefined choices are available.

## Props

The `Dropdown` component accepts the following props:

- **`name`** (required): A string that serves as the identifier for the dropdown. It is used for accessibility purposes and should be unique within the form.

- **`title`**: The label displayed above the field.

- **`required`**: if true displays a `*` next to label.

- **`items`** (required): An array of objects representing the available options for selection. Each object should contain at least a `label` and a `value` property.

- **`styles`**: An object to apply styles. Is should contain the following keys `title`, `error`,`picker`, and picker should contain `inputAndroid`, `inputIOS`, `iconContainer`.

- **`placeholder`**: A string.

- **`...props`**: Any additional props to customize the dropdown, such as `disabled`.

## Usage

Here's an example of how to use the `Dropdown` component within the `Form` component:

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
  dropdownContainer: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 10,
    fontSize: 16,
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
          label: "Select a Fruit:",
          style: styles.label,
        },
        {
          type: "dropdown",
          name: "fruitDropdown",
          items: [
            { label: "Apple", value: "apple" },
            { label: "Banana", value: "banana" },
            { label: "Cherry", value: "cherry" },
          ],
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
