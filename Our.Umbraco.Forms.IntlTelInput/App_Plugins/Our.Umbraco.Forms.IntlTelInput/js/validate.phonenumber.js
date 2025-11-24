jQuery.validator.addMethod("validatephonenumber",
    function (value, element, params) {
        if (value) {
            var iti = window.intlTelInputUtils;
            var cc = element.getAttribute('data-intl-input-cc');
            var isValid = iti && cc ? iti.isValidNumber(value, cc) : false;
            return isValid;
        }

        return true;
    });
jQuery.validator.unobtrusive.adapters.addBool("validatephonenumber");