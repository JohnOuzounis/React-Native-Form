import React from 'react';
import Utils from '../../../utils/utils';

import defaultStyle from './InputField.styles.js';
import { Text, View } from 'react-native';

const InputFieldReadOnly = ({
    Label,
    classNames,
    name,
    value,
    defaultStyles: formStyles,
    ...props
}) => {
    return (
        <View
            style={Utils.classes(
                formStyles.wrap,
                formStyles.wrapReadOnly,
                defaultStyle.wrap,
                defaultStyle.wrapReadOnly,
                classNames?.wrap,
                classNames?.wrapReadOnly
            )}
        >
            <Label
                className={Utils.classes(
                    formStyles.label,
                    formStyles.labelReadOnly,
                    defaultStyle.label,
                    defaultStyle.labelReadOnly,
                    classNames?.label,
                    classNames?.labelReadOnly
                )}
            />
            <Text
                style={Utils.classes(
                    formStyles.input,
                    formStyles.inputReadOnly,
                    defaultStyle.input,
                    defaultStyle.inputReadOnly,
                    classNames?.input,
                    classNames?.inputReadOnly
                )}
            >
                {value || '-'}
            </Text>
        </View>
    );
};

export default InputFieldReadOnly;
