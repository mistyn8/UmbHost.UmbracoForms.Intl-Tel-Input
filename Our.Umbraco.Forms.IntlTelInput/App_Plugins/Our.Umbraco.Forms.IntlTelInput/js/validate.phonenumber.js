if (window.jQuery && jQuery.validator && jQuery.validator.unobtrusive) {
    jQuery.validator.addMethod("validatephonenumber",
        function (value, element, params) {
            if (value) {
                const iti = element._itiInstance
                var isValid = iti ? iti.isValidNumber() : false;
                return isValid;
            }

            return true;
        });
    jQuery.validator.unobtrusive.adapters.addBool("validatephonenumber");
}