require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes =
require("./routes/authRoutes");

const prescriptionRoutes =
require("./routes/prescriptionRoutes");

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/prescriptions",
    prescriptionRoutes
);

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});