const exress = require("express");
const app = exress();
const connectDB = require("./Config/ConnectDB")


const PORT = 5000;
app.listen(PORT, () => console.log("server is running on port" + " " + PORT));

app.use(exress.json());

// app.use()


// app.all("*", (req, res) => {
//     res.status(404).json({
//         message: "Page not found"
//     })
// })