const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://sparshKarna:Arkita@cluster0.md0q8pw.mongodb.net/Legal_Lookup');

const loginSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    saved: [String]
})

const Login = mongoose.model('Login', loginSchema);

module.exports = Login;