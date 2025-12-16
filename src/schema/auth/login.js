import Joi from "joi-browser"


export const PhoneSchema = {
  phone_number: Joi.string()
    .pattern(/^[0-9]{9,12}$/)
    .required()
    .error(errors => {
      errors.forEach(err => {
        if (err.type === "any.empty") {
          err.message = t("Please enter your phone number!")
        } else if (err.type === "string.pattern.base") {
          err.message = t("Please enter a valid phone number!")
        }
      })
      return errors
    })
}

export const OtpSchema = {
  otp: Joi.string()
    .length(6)
    .pattern(/^[0-9]+$/)
    .required()
    .error(errors => {
      errors.forEach(err => {
        if (err.type === "any.empty") {
          err.message = t("Please enter the OTP code!")
        } else if (err.type === "string.length") {
          err.message = t("OTP should be exactly 6 digits!")
        } else if (err.type === "string.pattern.base") {
          err.message = t("OTP must contain only numbers!")
        }
      })
      return errors
    })
}
