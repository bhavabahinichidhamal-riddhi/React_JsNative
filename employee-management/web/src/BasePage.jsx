
import { useRef, useCallback } from 'react'

function BasePage() {

    const controls = useRef(new Map())

    // Register a control
    const registerControl = useCallback((name, validate) => {

        controls.current.set(name, validate)

        // Unregister when component is removed
        return () => {
            controls.current.delete(name)
        }

    }, [])

    // Common validation method
    const validatePage = useCallback(() => {

        let isPageValid = true

        controls.current.forEach((validate) => {

            const isValid = validate()

            if (!isValid) {
                isPageValid = false
            }

        })

        return isPageValid

    }, [])

    // Common Save button method
    const handleSave = useCallback((onSuccess) => {

        const isValid = validatePage()

        if (!isValid) {
            return
        }

        // Execute page-specific save logic
        onSuccess()

    }, [validatePage])

    return {
        registerControl,
        validatePage,
        handleSave
    }
}

export default BasePage
