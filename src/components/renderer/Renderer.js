import { useFormContext as useReactFormContext } from 'react-hook-form';
import { useInputs } from '../../providers/formRegistry/FormRegistry';
import { Controller } from 'react-hook-form';
import { Text, View } from 'react-native';
import Utils from '../../utils/utils';

const Renderer = ({ defaultStyles, readOnly, fieldConfig, ...props }) => {
    const { inputs, cosmetics } = useInputs();
    const reactFormContext = useReactFormContext();

    const getValidationRules = (validation = {}) => {
        return {
            validate: value => {
                for (const [key, rule] of Object.entries(validation)) {
                    if (typeof rule === 'function') {
                        const result = rule(value);

                        if (!result || typeof result === 'string') {
                            return result;
                        }
                    }
                }
                return true;
            },
        };
    };

    const InputElement = inputs[fieldConfig.type];
    const CosmeticElement = cosmetics[fieldConfig.type];

    const Label = cosmetics.label.component;
    const rules = getValidationRules(fieldConfig.validation);

    if (InputElement) {
        const Component =
            readOnly && InputElement.componentReadOnly
                ? InputElement.componentReadOnly
                : InputElement.component;

        if (readOnly) {
            fieldConfig.value = reactFormContext.getValues(fieldConfig.name);
        }

        const fieldErrors = reactFormContext.formState.errors;
        const isVisible = fieldConfig.visible
            ? fieldConfig.visible(reactFormContext.watch)
            : true;
        const isDisabled = fieldConfig.disabled?.(reactFormContext.watch);

        return (
            isVisible && (
                <View
                    style={Utils.classes(
                        defaultStyles.outer,
                        fieldConfig.classNames?.outer
                    )}
                >
                    <Component
                        {...fieldConfig}
                        {...reactFormContext}
                        rules={rules}
                        defaultStyles={defaultStyles}
                        Label={({ className }) => (
                            <Label
                                className={className}
                                defaultStyles={defaultStyles}
                                label={fieldConfig.alias}
                                rules={rules}
                                required={fieldConfig.validation?.required}
                                readOnly={readOnly}
                            />
                        )}
                        Controller={Controller}
                        disabled={isDisabled}
                        visible={isVisible}
                    />
                    {fieldErrors[fieldConfig.name] && (
                        <Text
                            style={Utils.classes(
                                defaultStyles.error,
                                fieldConfig.classNames?.error
                            )}
                        >
                            {fieldErrors[fieldConfig.name].message}
                        </Text>
                    )}
                </View>
            )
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
