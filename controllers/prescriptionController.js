const Prescription =
require("../models/prescriptionModel");

exports.createPrescription = (
    req,
    res
) => {

    const doctor_id = req.user.id;

    const {
        patient_id,
        medicine,
        dosage,
        notes
    } = req.body;

    Prescription.createPrescription(
        doctor_id,
        patient_id,
        medicine,
        dosage,
        notes,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message:
                "Prescription Created"
            });
        }
    );
};

exports.getDoctorPrescriptions = (
    req,
    res
) => {

    Prescription.getDoctorPrescriptions(
        req.user.id,
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });
            }

            res.json(rows);
        }
    );
};

exports.getPatientPrescriptions = (
    req,
    res
) => {

    Prescription.getPatientPrescriptions(
        req.user.id,
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });
            }

            res.json(rows);
        }
    );
};

exports.updatePrescription = (
    req,
    res
) => {

    const { id } = req.params;

    const {
        medicine,
        dosage,
        notes
    } = req.body;

    Prescription.updatePrescription(
        id,
        medicine,
        dosage,
        notes,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message:
                "Prescription Updated"
            });
        }
    );
};