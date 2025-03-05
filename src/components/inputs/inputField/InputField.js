import React from 'react';

import Utils from '../../../utils/utils';

import defaultStyle from './InputField.styles.js';
import { TextInput, View } from 'react-native';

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
    disabled,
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
                render={({ field: { onChange, onBlur, value } }) => {
                    return (
                        <TextInput
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            editable={!disabled}
                            keyboardType={props.type}
                            style={Utils.classes(
                                formStyles.input,
                                defaultStyle.input,
                                classNames?.input,

                                errors[name] && formStyles.inputError,
                                errors[name] && defaultStyle.inputError,
                                errors[name] && classNames?.inputError,

                                disabled && formStyles.inputDisabled,
                                disabled && defaultStyle.inputDisabled,
                                disabled && classNames?.inputDisabled
                            )}
                        />
                    );
                }}
            />
        </View>
    );
};

export default InputField;
