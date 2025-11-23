import sequelize from "../sequelize.js"
import { DataTypes } from "sequelize";
import { email } from "../../constants/validation.js";

const User = sequelize.define("users", {
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
            args: true,
            msg: "Email is already exist"
        },
        validate: {
            is: {
                args: email.value,
                msg: email.message
            }
        }

    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    mustChangePassword: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "user"
    }
})

// User.sync({alter: true})
// User.sync({force: true})

export default User;