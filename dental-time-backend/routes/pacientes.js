const express = require('express');
const router = express.Router();

let pacientes = [
    {
        dni: "12345678A",
        name: "Juan",
        surname: "Pérez García",
        direction: "Calle Falsa 123, Madrid",
        town: "Madrid",
        CP: "28001",
        phoneNumber: "600123456",

    },
    {
        dni: "87654321T",
        name: "María",
        surname: "López Martínez",
        direction: "Avenida Siempre Viva 456, Barcelona",
        town: "Barcelona",
        CP: "08001",
        phoneNumber: "600654321"
    },
];

// Obtener todos los pacientes
router.get('/', (req, res) => {
    res.status(200).json(pacientes);
});

// GET por DNI
router.get('/:dni', (req, res) => {
    const paciente = pacientes.find(p => p.dni.toUpperCase() === req.params.dni.toUpperCase());
    if (!paciente) {
        return res.status(404).json({ message: "Patient not found with the provided DNI" });
    }
    res.status(200).json(paciente);
});

//POST crear un paciente nuevo
router.post('/', (req, res) => {
    const { dni, name, surname, direction, town, CP, phoneNumber } = req.body;
    if (!dni || !name || !surname || !direction || !town || !CP || !phoneNumber) {
        return res.status(400).json({ message: "Need all fields" });
    }

    const paciente = pacientes.find(p => p.dni.toUpperCase() === dni.toUpperCase());

    pacientes.push({ dni, name, surname, direction, town, CP, phoneNumber });
    res.status(201).json({ message: "Patient created successfully" });
});

//PUT modificar paciente

router.put('/:dni', (req, res) => {
    const index = pacientes.findIndex(
        (p) => p.dni.toUpperCase() === req.params.dni.toUpperCase()
    );

    if (index === -1) {
        return res.status(404).json({
            message: `Patient not found with DNI: ${req.params.dni}`
        });
    }

    const { name, surname, direction, town, CP, phoneNumber } = req.body;

    if (!name || !surname || !direction || !town || !CP || !phoneNumber) {
        return res.status(400).json({ message: "All fields are required" });
    }

    pacientes[index] = {
        dni: pacientes[index].dni,
        name,
        surname,
        direction,
        town,
        CP,
        phoneNumber
    };

    res.status(200).json({
        message: 'Patient updated successfully',
        paciente: pacientes[index]
    });
});

//delete eliminar paciente
router.delete('/:dni', (req, res) => {
    const index = pacientes.findIndex(p => p.dni === req.params.dni);
    if (index === -1) {
        return res.status(404).json({ message: "Patient not found with the provided parameter" });
    }
    const pacienteDeleted = pacientes.splice(index, 1);
    res.status(200).json({ message: "Patient deleted successfully", paciente: pacienteDeleted[0] });
});

module.exports = router;