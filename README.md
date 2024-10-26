# React-Native-Form

The `Form` component is a flexible and reusable form builder for React Native applications. It allows the creation of forms using a set of options that define the various form elements, such as inputs, checkboxes, switches, dropdowns, and labels. The component is designed to handle references and retrieve form data efficiently.

## Installation

You can install the `Form` component from the GitHub repository:

```bash
npm install https://github.com/JohnOuzounis/React-Native-Form.git
```

## Component Breakdown

`Form`

- Props:
  - `options`: An array of objects that define the structure and properties of the form elements.
  - `validators`: An object with functions that take an argument and return `null` if it's valid or an error message.
    - Each option can declare a `validators` array that contains keys of the validators object. If an option is invalid an error is thrown.
- Functionality:
  - Uses the forwardRef to expose a getFormData method, which retrieves the values of all form elements.
  - Each form element type (e.g., label, input, checkbox) is mapped to its corresponding component for rendering.

### Supported Input Types

- label: Renders a label component.
- text: Renders a text input.
- number: Renders a number input.
- checkbox: Renders a checkbox input.
- switch: Renders a toggle switch.
- select: Renders a dropdown selector.
- multiselect: Renders a dropdown selector that allows for multiple selections.
- container: Wraps child components in a container.

## Documentation

- [Container](./docs/Container.md)
- [Label](./docs/Label.md)
- [Input](./docs/Input.md)
- [Checkbox](./docs/Checkbox.md)
- [Switch](./docs/Switch.md)
- [Dropdown](./docs/Dropdown.md)
- [MultiDropdown](./docs/MultiDropdown.md)

## License

This project is **unlicensed**. You are free to use, modify, and distribute the code without any restrictions.
