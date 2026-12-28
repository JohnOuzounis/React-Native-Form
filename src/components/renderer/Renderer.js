import { useMemo } from 'react';
import { useFormContext as useReactFormContext } from 'react-hook-form';
import { useInputs } from '../../providers/formRegistry/FormRegistry';
import { Controller } from 'react-hook-form';
import { Text, View } from 'react-native';
import Utils from '../../utils/utils';

const getValidationRules = (validation = {}) => ({
    validate: value => {
        for (const rule of Object.values(validation)) {
            if (typeof rule === 'function') {
                const result = rule(value);

                if (!result || typeof result === 'string') {
                    return result;
                }
            }
        }
        return true;
    },
});

const Renderer = ({ defaultStyles, readOnly, fieldConfig, ...props }) => {
    const { inputs, cosmetics } = useInputs();
    const reactFormContext = useReactFormContext();

    const InputElement = inputs[fieldConfig.type];
    const CosmeticElement = cosmetics[fieldConfig.type];

    const LabelComponent = cosmetics.label.component;
    const { validation, alias } = fieldConfig;

    const rules = useMemo(() => getValidationRules(validation), [validation]);

    // Memoized so the label is not remounted on every render.
    const Label = useMemo(
        () =>
            function FieldLabel({ className }) {
                return (
                    <LabelComponent
                        className={className}
                        defaultStyles={defaultStyles}
                        label={alias}
                        rules={rules}
                        required={validation?.required}
                        readOnly={readOnly}
                    />
                );
            },
        [LabelComponent, defaultStyles, alias, rules, validation, readOnly],
    );

    if (InputElement) {
        const Component =
            readOnly && InputElement.componentReadOnly
                ? InputElement.componentReadOnly
                : InputElement.component;

        const isVisible = fieldConfig.visible
            ? fieldConfig.visible(reactFormContext.watch)
            : true;
        // Skip all further work for hidden fields.
        if (!isVisible) return false;

        const isDisabled = fieldConfig.disabled?.(reactFormContext.watch);
        const fieldErrors = reactFormContext.formState.errors;
        const valueProps = readOnly
            ? { value: reactFormContext.getValues(fieldConfig.name) }
            : null;

        return (
            <View
                style={Utils.classes(
                    defaultStyles.outer,
                    fieldConfig.classNames?.outer,
                )}
            >
                <Component
                    {...fieldConfig}
                    {...reactFormContext}
                    rules={rules}
                    defaultStyles={defaultStyles}
                    {...valueProps}
                    Label={Label}
                    Controller={Controller}
                    disabled={isDisabled}
                    visible={isVisible}
                />
                {fieldErrors[fieldConfig.name] && (
                    <Text
                        style={Utils.classes(
                            defaultStyles.error,
                            fieldConfig.classNames?.error,
                        )}
                    >
                        {fieldErrors[fieldConfig.name].message}
                    </Text>
                )}
            </View>
        );
    }

    if (CosmeticElement) {
        const Cosmetic = CosmeticElement.component;
        return (
            <Cosmetic
                {...props}
                {...fieldConfig}
                readOnly={readOnly}
                defaultStyles={defaultStyles}
            />
        );
    }

    return null;
};

export default Renderer;
