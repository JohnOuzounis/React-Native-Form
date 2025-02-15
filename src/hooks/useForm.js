import React, { useMemo } from 'react';
import { FormProvider, useForm as useReactHookForm } from 'react-hook-form';
import Form from '../components/form/Form';

export const useForm = (description, options = {}) => {
    const {
        styles = {},
        mode = 'onSubmit',
        reValidateMode = 'onSubmit',
    } = options;

    const reactHookForm = useReactHookForm({
        defaultValues: description.defaultValues,
        mode,
        reValidateMode,
        shouldFocusError: true,
        shouldUnregister: false,
    });

    const updateDescription = (newDescription, options = {}) => {
        const { shouldValidate = false } = options;
        const desc = { ...description, ...newDescription };

        for (const [name, value] of Object.entries(desc.defaultValues)) {
            if (reactHookForm.getValues(name) !== value) {
                reactHookForm.setValue(name, value, {
                    shouldValidate: shouldValidate,
                });
            }
        }
    };

    const _Form = useMemo(
        () =>
            ({ readOnly = false }) =>
                React.createElement(FormProvider, reactHookForm, [
                    React.createElement(Form, {
                        key: 'form',
                        description,
                        readOnly,
                        classNames: styles,
                    }),
                ]),
        []
    );

    return {
        ...reactHookForm,
        updateDescription,
        Form: _Form,
    };
};

export default useForm;
