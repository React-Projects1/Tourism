import Joi from "joi-browser"
import { t } from "i18next"

class Validation {
  static validatePhone(data) {
    const schema = {
      phone_number: Joi.string()
        .empty('')
        .required()
        .regex(/^\+9639\d{8}$/)
        .label("Phone Number")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter your phone number!")
            } else if (err.type === "string.regex.base") {
              err.message = t("Phone number must start with +963 and contain 9 digits after 9")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateEmail(data) {
    const schema = {
      email: Joi.string()
        .empty('')
        .required()
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)
        .label("Email")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter your email!")
            } else if (err.type === "string.regex.base") {
              err.message = t("Please enter a valid email address!")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateField(data) {
    const schema = {
      field: Joi.string()
        .empty('')
        .required()
        .label("This field")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter a Value!")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateName(data) {
    const schema = {
      name: Joi.string()
        .empty('')
        .required()
        .min(3)
        .max(100)
        .label("This name")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter a name!")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateOtp(data) {
    const schema = {
      otp: Joi.string()
        .empty('')
        .required()
        .regex(/^\d{6}$/)
        .label("OTP Code")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter the OTP code!")
            } else if (err.type === "string.regex.base") {
              err.message = t("OTP must be exactly 6 digits!")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateLink(data) {
    const schema = {
      link: Joi.string()
        .empty('')
        .required()
        .uri({ scheme: ['http', 'https'] })
        .label("Website Link")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter the website link!")
            } else if (err.type === "string.uri") {
              err.message = t("Please enter a valid URL starting with http or https!")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateDescription(data) {
    const schema = {
      description: Joi.string()
        .empty('')
        .required()
        .min(30)
        .max(1000)
        .label("Description")
        .error(errors => {
          errors.forEach(err => {
            if (err.type === "any.required" || err.type === "string.empty") {
              err.message = t("Please enter a description!")
            } else if (err.type === "string.min") {
              err.message = t("The description must be at least 30 characters!")
            } else if (err.type === "string.max") {
              err.message = t("The description must not exceed 1000 characters!")
            }
          })
          return errors
        }),
    }

    return this.runValidation(data, schema)
  }

  static validateImage(file) {
    if (!file) {
      return { image: t("Please upload an image!") }
    }
    const maxSize = 2 * 1024 * 1024
    if (file.size > maxSize) {
      return { image: t("Image size must not exceed 2MB!") }
    }
    return false
  }

  static runValidation(data, schema) {
    const result = Joi.validate(data, schema, { abortEarly: false })
    const { error } = result

    if (!error) return false

    const errors = {}
    for (const item of error.details) {
      const name = item.path[0]
      const message = item.message
      errors[name] = message
    }
    return errors
  }
}

export default Validation
