const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("PayOS ESP32 Server Dang Chay");
});

app.post("/create", async (req, res) => {

    const { product, amount, quantity } = req.body;

    res.json({
        success: true,
        product,
        amount,
        quantity,
        qrLink: "https://example.com/qr-test"
    });

});

app.get("/status/:id", (req, res) => {

    res.json({
        paid: false
    });

});

app.post("/webhook", (req, res) => {

    console.log(req.body);

    res.sendStatus(200);

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log("Server Running Port " + PORT);

});
