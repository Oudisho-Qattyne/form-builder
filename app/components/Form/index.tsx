import { useCallback, useEffect, useState } from "react";
import Input from "../input";
import type { InputProps } from "../input/types";


type FormInputFieldObject = Record<string, InputProps>

interface ButtonProps {
    onClick?: () => void;
    title?: string;
}



interface FormProps {
    title?: string;
    inputFields: InputProps[];
    onSubmit: () => void;
    onChange?:(inputFields : InputProps[]) => void
    submitButton?: React.FC<ButtonProps>
    submitTitle?: string
    className?: string;
    containerClassName?: string;

}


export default function Form({ inputFields, onSubmit, className, containerClassName, submitButton: SubmitButton, title, submitTitle , onChange}: FormProps) {
    const [formInputFields, setFormInputFields] = useState<FormInputFieldObject>({})
    const [hasErrors , setHasErrors] = useState<boolean>(false)
    const updateField = useCallback((fieldId : string, newValue: any) => {
        setFormInputFields(prev => ({
            ...prev,
            [fieldId]: {
                ...prev[fieldId],
                value: newValue,
                error: '',
            },
        }));
    }, []);

        const handleFieldError = useCallback((fieldId: string, error: string | null) => {
        setFormInputFields(prev => ({
            ...prev,
            [fieldId]: {
                ...prev[fieldId],
                error: error || '',
            },
        }));
    }, []);

    useEffect(() => {
        const initialFields: Record<string, InputProps> = {};
        inputFields.forEach((i: InputProps) => {
            initialFields[i.id] = {
                ...i,
                onChange: (value) => {
                    i.onChange?.(value)
                    updateField(i.id , value)
                },
                onError: (error) => handleFieldError(i.id , error)
                
            }
        })
        setFormInputFields(initialFields)
    }, [])

    useEffect(() => {
        setHasErrors(false)
        const inputFields = Object.values(formInputFields).map(i => formInputFields[i.id])
        onChange?.(inputFields)
    } , [formInputFields])
    
    const handleSubmit = () => {
        
    }
    return (
        <form className="">
            {
                title && <p className="text-4xl py-3">
                    {title}
                </p>
            }
            <div>
                {
                    Object.values(formInputFields).map(i =>
                        <Input {...i} key={i.id}/>)
                }
            </div>
            {
                SubmitButton ?

                    <SubmitButton onClick={onSubmit} title={submitTitle ? submitTitle : 'submit'} /> :

                    <button className="hover:bg-black hover:text-white" onClick={onSubmit}>{submitTitle ? submitTitle : 'submit'}</button>

            }
        </form>
    )
}
