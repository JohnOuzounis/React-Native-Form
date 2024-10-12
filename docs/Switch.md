# Switch

The `Switch` component is a customizable toggle switch that allows users to switch between two states (enabled and disabled). It is commonly used in forms to capture binary preferences or options.

## Props

The `Switch` component accepts the following props:

- **`name`** (required): A string that serves as the identifier for the switch. It is used for accessibility purposes and should be unique within the form.

- **`title`**: The label displayed next to the field.

- **`styles`**: An optional object to customize the styles of the switch.
  The styles prop is expected to be an object that can contain `title`, `error` as well as any of the following keys:

  1.  switch:

      - Type: Object

      - Description: The base style for the switch container. This style defines the overall appearance of the switch, including dimensions, border radius, and background color when in the off state.

  2.  switchOn:

      - Type: Object

      - Description: The style applied to the switch when it is toggled on (enabled). This typically changes the background color of the switch to visually indicate that it is active.

  3.  switchOff:

      - Type: Object

      - Description: The style applied to the switch when it is toggled off (disabled). This style is used to represent the switch in its inactive state.

  4.  circle:

      - Type: Object

      - Description: The style for the circular knob that slides between the on and off positions. It defines the dimensions and appearance of the circular element.

  5.  circleOn:

      - Type: Object
      - Description: The style applied to the circular knob when the switch is toggled on. This style typically positions the circle to the right side of the switch.

  6.  circleOff:

      - Type: Object
      - Description: The style applied to the circular knob when the switch is toggled off. This style typically positions the circle to the left side of the switch.

- **`...props`**: Any additional props to customize the switch, such as `disabled`.

## Usage

Here's an example of how to use the `Switch` component within the `Form` component:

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
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    marginRight: 10,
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
          label: "Enable Notifications:",
          style: styles.label,
        },
        {
          type: "switch",
          name: "notificationsSwitch",
          styles: {
            switchContainer: styles.switchContainer,
          },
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
