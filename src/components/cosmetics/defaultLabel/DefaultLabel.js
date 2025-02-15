import React from 'react';
import { Text } from 'react-native';

const DefaultLabel = ({ label, className, required, readOnly, ...props }) => {
    return (
        <Text style={className}>
            {label}
            {required && !readOnly ? ' *' : ''}
        </Text>
    );
};
export default DefaultLabel;
