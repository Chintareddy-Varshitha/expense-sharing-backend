const express = require("express");
const bodyParser = require("body-parser");

const users = require("./routes/users");
const groups = require("./routes/groups");
const expenses = require("./routes/expenses");
const balances = require("./routes/balances");

const app = express();
app.use(bodyParser.json());

app.use("/users", users);
app.use("/groups", groups);
app.use("/expenses", expenses);
app.use("/balances", balances);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
