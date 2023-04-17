module.exports = {
    "env": {
        "browser": true,
        "es2021": true
    },
    "extends": "eslint:recommended",
    "overrides": [
    ],
    "parserOptions": {
        "ecmaVersion": "latest",
        "sourceType": "module"
    },    
    "rules": {
        "semi": [
            "error",
            "always",
            {
                "omitLastInOneLineBlock": true
            }
        ],
        "prettier/prettier": "off",
        "no-extra-semi": "off",
        "no-undef": "off",
        "no-unused-vars": "off",
        "space-before-blocks": "off"
    }
}
