import React, { useMemo } from 'react';

import Utils from '../../utils/utils';
import Renderer from '../renderer/Renderer';

import formStyles from './Form.styles.js';
import { View } from 'react-native';

const Form = ({ description, readOnly = false, classNames }) => {
    const defaultStyles = useMemo(
        () => Utils.classes(formStyles, classNames),
        [classNames],
    );

    return (
        <View style={defaultStyles.form}>
            {description.children.map((fieldConfig, index) => (
                <Renderer
                    key={fieldConfig.name ?? `${fieldConfig.type}-${index}`}
                    defaultStyles={defaultStyles}
                    readOnly={readOnly}
                    fieldConfig={fieldConfig}
                />
            ))}
        </View>
    );
};

export default Form;
