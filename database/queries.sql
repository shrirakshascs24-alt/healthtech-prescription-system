-- View all users
SELECT * FROM users;

-- View all prescriptions
SELECT * FROM prescriptions;

-- Doctor prescriptions
SELECT * FROM prescriptions
WHERE doctor_id = 1;

-- Patient prescriptions
SELECT * FROM prescriptions
WHERE patient_id = 2;

-- Update prescription
UPDATE prescriptions
SET medicine='Paracetamol',
dosage='Twice Daily'
WHERE id=1;

-- Delete prescription
DELETE FROM prescriptions
WHERE id=1;