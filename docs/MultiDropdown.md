# MultiDropdown

The `MultiDropdown` component is a customizable multi-select dropdown that allows users to select multiple values from a list of options. It's useful when capturing multiple selections in a form.

## Props

The `MultiDropdown` component accepts the following props:

- **`placeholder`**: A string that displays as a placeholder text in the dropdown before any selection is made.

- **`title`**: The label displayed above the dropdown.

- **`required`**: A boolean that, if `true`, shows a `*` next to the label to indicate that the field is mandatory.

- **`styles`**: An object to customize the component's appearance. It can contain the following keys: `title`, `error`, `picker`, and `option`. The `picker` style should further contain `inputAndroid`, `inputIOS`, `iconContainer` for platform-specific styling. The `option` style should contain a `container` and a `label`.

- **`options`** (required): An array of values representing the available items to be selected.

- **`defaultValue`**: An array of initial values that must exist in options

- **`...props`**: Any additional props to pass to the `RNPickerSelect` component, such as `disabled`.

## Methods

The component exposes the following methods via `useImperativeHandle`:

- **`getValue`**: Returns an array of selected values.
- **`setError`**: Sets an error message to be displayed below the dropdown.

## Usage

Here's an example of how to use the `MultiDropdown` component within a `Form` component:

```javascript
import React, { useRef } from "react";
import { View, Button, StyleSheet } from "react-native";
import Form from "../components/Form"; // Path to your Form component

export default function App() {
  const formRef = useRef();

  const handleSubmit = () => {
    if (formRef.current) {
      try {
        const formData = formRef.current.getFormData();
        console.log(formData);
      } catch (error) {
        console.error(error.message);
      }
    }
  };

  const options = [
    {
      type: "multiselect",
      name: "fruitDropdown",
      title: "Fruits",
      defaultValue: ["Apple"],
      options: ["Apple", "Banana", "Cherry", "Orange", "Mango"],
      placeholder: "Select fruits",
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
});
```

## Styling

You can customize the `MultiDropdown` by providing a `styles` object:

- **`title`**: Styles the title above the dropdown.
- **`error`**: Styles the error message displayed when the dropdown is invalid.
- **`picker`**: Styles the dropdown itself. You can apply platform-specific styling using `inputAndroid`, `inputIOS`, etc.
- **`option`**: Styles the selected options. It contains `container`, `label`, and `button` styles.

## Example Styles

```javascript
const pickerStyles = StyleSheet.create({
  inputAndroid: {
    alignSelf: "stretch",
    backgroundColor: "white",
    padding: 10,
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
  },
  inputIOS: {
    alignSelf: "stretch",
    backgroundColor: "white",
    padding: 10,
    borderWidth: 2,
    borderColor: "#000000",
    borderRadius: 10,
  },
});
```
