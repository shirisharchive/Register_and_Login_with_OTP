const Joi = require("joi");

class Validation {
    registerUser = async (data) => {
        const schema = Joi.object({
            name: Joi.string().required(),
            email: Joi.string().email().required()
        });
        return await schema.validateAsync(data);
    };

    activateUser = async (data) => {
        const schema = Joi.object({
            email: Joi.string().email().required(),
            otp: Joi.string().length(6).required(),
            password: Joi.string().min(6).required(),
            confirmPassword: Joi.string().min(6).required(),
        });
        return await schema.validateAsync(data);
    };

    loginUser = async (data) => {
        const schema = Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().required(),
        });
        return await schema.validateAsync(data);
    };

    forgotPassword = async (data) => {
        const schema = Joi.object({
            email: Joi.string().email().required(),
        });
        return await schema.validateAsync(data);
    };

    resetPassword = async (data) => {
        const schema = Joi.object({
            otp: Joi.string().length(6).required(),
            newPassword: Joi.string().min(6).required(),
        });
        return await schema.validateAsync(data);
    };
}

const userSVC = new Validation();
module.exports=userSVC;