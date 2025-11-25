function ourUmbracoFormsIntlTelInput(fieldId, enableIPBasedCountry, initialCountry, autoPlaceholder, ipInfoKey, placeholderType, preferredCountries, onlyCountries) {

    var input = document.querySelector("#phone_intl_" + fieldId);

    var intlTelInputOptions = {};

    intlTelInputOptions.initialCountry = initialCountry;
    intlTelInputOptions.loadUtils = () => import("/App_Plugins/Our.Umbraco.Forms.IntlTelInput/js/utils.js");

    if (enableIPBasedCountry) {
        intlTelInputOptions.geoIpLookup = function (success, failure) {
            $.get("https://ipinfo.io/json?token=" + ipInfoKey, function () { }, "json").always(function (resp) {
                var countryCode = (resp && resp.country) ? resp.country : "gb";
                success(countryCode);
            });
        }
    }

    if (autoPlaceholder) {
        intlTelInputOptions.autoPlaceholder = "aggressive";
    }

    if (placeholderType) {
        intlTelInputOptions.placeholderNumberType = placeholderType;
    }

    if (preferredCountries) {
        intlTelInputOptions.preferredCountries = preferredCountries;
    }

    if (onlyCountries) {
        intlTelInputOptions.onlyCountries = onlyCountries;
    }

    var iti = intlTelInput(input,
        intlTelInputOptions);

    //have to store the iti instance now
    input._itiInstance = iti;

    var fullphone_output = document.querySelector("#fullphone_" + fieldId);
    var country_output = document.querySelector("#country_" + fieldId);
    var dialcode_output = document.querySelector("#dialcode" + fieldId);

    var handleChange = function () {
        var number = iti.isValidNumber() ? iti.getNumber() : undefined;
        var countryCode = iti.getSelectedCountryData()?.iso2 ?? undefined;
        var dialCode = iti.getSelectedCountryData()?.dialCode ?? undefined;

        if (fullphone_output && number) {
            fullphone_output.value = number;
        }

        if (country_output && countryCode) {
            country_output.value = countryCode;
        }

        if (dialcode_output && dialCode) {
            dialcode_output.value = dialCode;
        }

    };

    input.addEventListener('change', handleChange);
    input.addEventListener('countrychange', function () {
        handleChange();
        if (window.jQuery && jQuery.validator && jQuery.validator.unobtrusive) {
            // jQuery Unobtrusive Validation path            
            if (input.value.length > 0) {
                $(input).valid();  // Run validation only on country change
            }
        }
    });
    input.addEventListener('keyup', handleChange);
}