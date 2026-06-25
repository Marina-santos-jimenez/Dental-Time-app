const express = require('express');
const cors = require('cors');
const pacienteRoutes = require('./routes/pacientes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/pacientes", pacienteRoutes);

app.get("/",(req,res)=>{
    res.json({message:'API Rest Dental Time is running successfully'});
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


