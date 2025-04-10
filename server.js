const jsonServer = require("json-server");
const auth = require("json-server-auth");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.post("/change-password", (req, res) => {
    const { email, currentPassword, newPassword } = req.body;

    const user = db.users.find((user) => user.email === email);

    if (user && user.password === currentPassword) {
        user.password = newPassword;
        res.status(200).json({ message: "Password updated successfully" });
    } else {
        res
            .status(400)
            .json({ message: "Invalid current password or user not found" });
    }
});

server.db = router.db;

server.use(middlewares);

server.use(auth);
server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`JSON Server is running on port ${PORT}`);
});
