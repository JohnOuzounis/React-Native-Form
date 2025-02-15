import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    form: {
        alignSelf: 'stretch',
        gap: 5,
        marginBottom: 10,
    },
    error: {
        color: 'red',
        fontSize: 12,
        margin: 0,
    },
    outer: {
        flexDirection: 'column',
        alignSelf: 'stretch',
    },
    wrap: {
        flexDirection: 'column',
        alignSelf: 'stretch',
    },
    label: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    wrapReadOnly: {
        flexDirection: 'row',
    },
    inputReadOnly: {
        borderWidth: 0,
    },
});

export default styles;
