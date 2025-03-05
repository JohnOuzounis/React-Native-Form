# React-Native-Form

A powerful, flexible form-handling solution built on **React Hook Form** for **React Native**.

## Features

-   **React Hook Form Integration**: Uses `react-hook-form` for efficient form handling.
-   **Dynamic Form Rendering**: Renders forms dynamically based on a `description` object.
-   **Validation Support**: Provides field-level validation using functions.
-   **Read-Only Mode**: Supports rendering fields in a non-editable state.
-   **Custom Inputs & Cosmetics**: Supports custom input components and cosmetic elements through a registry.

---

## Installation

```sh
npm install react-hook-form
```

---

## Usage

### 1. Define the Form Description

The `description` object defines the structure of the form, including fields, validation rules, and default values.

```js
const useTestForm = () => {
    return {
        children: [
            {
                type: 'label',
                label: 'My Test Form',
            },
            {
                type: 'text',
                name: 'username',
                alias: 'Username',
                validation: {
                    required: value => {
                        if (value.trim() === '')
                            return 'This field is required';
                        return true;
                    },
                    minLength: value =>
                        value.length >= 5 ||
                        'Must be at least 5 characters long',
                },
            },
            {
                type: 'number',
                name: 'phone',
                alias: 'Phone',
            },
        ],
        defaultValues: {
            input: 'testUser',
        },
    };
};
```

### 2. Use the `useForm` Hook

The `useForm` hook initializes the form and provides helper methods like `handleSubmit`, `watch`, and `updateDescription`.

```js
const Test = () => {
    const description = useTestForm();
    const { Form, handleSubmit, watch, updateDescription } = useForm(
        description,
        { styles }
    );

    const onSubmit = data => {
        console.log(data);
    };

    return (
        <View style={{ flex: 1, alignItems: 'center', padding: 20 }}>
            <Form />
            <Button onPress={handleSubmit(onSubmit)} title='Submit' />
        </View>
    );
};
```

## API

### `useForm(description, options)`

| Parameter     | Type     | Description                                                          |
| ------------- | -------- | -------------------------------------------------------------------- |
| `description` | `Object` | The form structure including fields, validation, and default values. |
| `options`     | `Object` | Optional settings like styles and form mode.                         |

#### Returns:

-   `{ Form, handleSubmit, watch, updateDescription }`

### `watch(fieldName)`

Watches a specific field value.

### `handleSubmit(onSubmit)`

Handles form submission.

### `updateDescription(newDescription)`

Updates the form dynamically.

---

## Customization

You can register custom components using the `registerCosmetic` or `registerInput` function:

```js
useEffect(() => {
    registerCosmetic('label2', {
        component: () => <Text>Custom Label</Text>,
    });
});
```

### Creating Custom Inputs

To create a custom input, follow the same structure as `InputField`. A custom input should:

-   Use `Controller` for controlled inputs.
-   Accept `rules` for validation.
-   Display error messages dynamically.
-   Accept `Label`, `defaultStyles`, and other common props.

#### Props

| Prop            | Type              | Description                                                                             | Required |
| --------------- | ----------------- | --------------------------------------------------------------------------------------- | -------- |
| `name`          | `string`          | Unique identifier for the input field. Used for form registration.                      | Yes      |
| `rules`         | `Object`          | Validation rules from React Hook Form. E.g., `{ required: 'Message' }`.                 | No       |
| `Label`         | `React.Component` | Component to render the input's label.                                                  | Yes      |
| `Controller`    | `React.Component` | `Controller` component from `react-hook-form` for controlled inputs.                    | Yes      |
| `classNames`    | `Object`          | Custom styles for parts of the input. Keys: `outer`, `wrap`, `label`, `input`, `error`. | No       |
| `defaultValue`  | `string`          | Initial value of the input. Defaults to `''`.                                           | No       |
| `control`       | `Object`          | Control object from `react-hook-form`'s `useForm` hook.                                 | Yes      |
| `formState`     | `Object`          | Form state containing `errors` for validation messages.                                 | Yes      |
| `defaultStyles` | `Object`          | Default styles provided by the form, merged with `classNames`.                          | No       |
| `...otherProps` | `any`             | Additional props passed to the input (e.g., `type`, `placeholder`).                     | No       |

##### Notes:

-   **`classNames`**: Override styles for specific parts...

#### Example custom input:

```js
const InputField = ({
    name,
    rules,
    Label,
    Controller,
    classNames,
    defaultValue = '',
    control,
    formState: { errors },
    defaultStyles: formStyles,
    ...props
}) => {
    return (
        <View
            style={Utils.classes(
                formStyles.wrap,
                defaultStyle.wrap,
                classNames?.wrap
            )}
        >
            <Label
                className={Utils.classes(
                    formStyles.label,
                    defaultStyle.label,
                    classNames?.label
                )}
            />
            <Controller
                name={name}
                control={control}
                rules={rules}
                defaultValue={defaultValue}
                render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        keyboardType={props.type}
                        style={Utils.classes(
                            formStyles.input,
                            defaultStyle.input,
                            classNames?.input,
                            errors[name] && formStyles.inputError,
                            errors[name] && defaultStyle.inputError,
                            errors[name] && classNames?.inputError
                        )}
                    />
                )}
            />
        </View>
    );
};
```

This ensures consistency and reusability across different input types.

---

## License

MIT License
