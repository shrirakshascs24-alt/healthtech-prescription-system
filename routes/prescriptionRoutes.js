const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const prescriptionController =
require("../controllers/prescriptionController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware("doctor"),
    prescriptionController.createPrescription
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("doctor"),
    prescriptionController.updatePrescription
);

router.get(
    "/doctor",
    authMiddleware,
    roleMiddleware("doctor"),
    prescriptionController.getDoctorPrescriptions
);

router.get(
    "/patient",
    authMiddleware,
    roleMiddleware("patient"),
    prescriptionController.getPatientPrescriptions
);

module.exports = router;