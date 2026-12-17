import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();
const port = 3000;

const dirname = path.resolve(path.dirname(''));

app.set("view engine", "ejs");
app.set("views", path.join(dirname, "src/views"));

app.use(express.static(path.join(dirname, "src/public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    "/apis",
    createProxyMiddleware({
        target: "http://localhost:8000",
        changeOrigin: true,
        pathRewrite: { "^/apis": "" },
    })
);

app.get("/", (_req, res) => {
    res.render("home", { title: "Home" });
});

app.get("/canvasses", (_req, res) => {
    res.render("viewers/canvasses", { title: "Canvasses" });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
