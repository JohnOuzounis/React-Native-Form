import React, { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm as useReactHookForm } from 'react-hook-form';
import Form from '../components/form/Form';

export const useForm = (description, options = {}) => {
    const {
        styles = {},
        mode = 'onSubmit',
        reValidateMode = 'onSubmit',
    } = options;

    const [formDescription, setFormDescription] = useState(description);
    const reactHookForm = useReactHookForm({
        defaultValues: formDescription.defaultValues,
        mode,
        reValidateMode,
        shouldFocusError: true,
        shouldUnregister: false,
    });

    const updateDescription = (newDescription, options = {}) => {
        const { shouldValidate = false } = options;
        const updatedDescription = { ...formDescription, ...newDescription };

        setFormDescription(updatedDescription);

        if (!updatedDescription.defaultValues) return;

        for (const [name, value] of Object.entries(
            updatedDescription.defaultValues
        )) {
            if (reactHookForm.getValues(name) !== value) {
                reactHookForm.setValue(name, value, {
                    shouldValidate: shouldValidate,
                });
            }
        }
    };

    useEffect(() => {
        if (!formDescription.defaultValues) return;

        for (const [name, value] of Object.entries(
            formDescription.defaultValues
        )) {
            if (reactHookForm.getValues(name) !== value) {
                reactHookForm.setValue(name, value, { shouldValidate: false });
            }
        }
    }, [formDescription, reactHookForm]);

    const _Form = useMemo(
        () =>
            ({ readOnly = false }) =>
                React.createElement(FormProvider, reactHookForm, [
                    React.createElement(Form, {
                        key: 'form',
                        description: formDescription,
                        readOnly,
                        classNames: styles,
                    }),
                ]),
        [formDescription]
    );

    return {
        ...reactHookForm,
        updateDescription,
        Form: _Form,
    };
};

export default useForm;
