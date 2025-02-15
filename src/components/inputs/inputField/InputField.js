import React from 'react';

import Utils from '../../../utils/utils';

import defaultStyle from './InputField.styles.js';
import { Text, TextInput, View } from 'react-native';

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
        <View style={Utils.classes(formStyles.outer, classNames?.outer)}>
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
                        );
                    }}
                />
            </View>
            {errors[name] && (
                <Text
                    style={Utils.classes(
                        defaultStyle.error,
                        formStyles.error,
                        classNames?.error
                    )}
                >
                    {errors[name].message}
                </Text>
            )}
        </View>
    );
};

export default InputField;
