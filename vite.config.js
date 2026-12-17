import { defineConfig } from "vite";
import { resolve } from "path";
import { readdirSync } from "fs";

const entries = readdirSync("src/public/js")
	.filter((file) => file.endsWith(".ts") && !file.endsWith(".d.ts"))
	.reduce((acc, file) => {
		const name = file.replace(/\.ts$/, "");
		acc[name] = resolve(__dirname, "src/public/js", file);
		return acc;
	}, /** @type {Record<string, string>} */ ({}));

export default defineConfig(({ mode }) => ({
	base: "/assets/",
	server: {
		proxy: {
			"/apis": {
				target: "http://localhost:8000",
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/apis/, ""),
			},
		}
	},
	build: {
		sourcemap: mode === "development",
		minify: mode !== "development",
		outDir: "src/public/assets",
		emptyOutDir: true,
		rollupOptions: {
			input: entries,
			output: {
				entryFileNames: "[name].js",
				chunkFileNames: "chunks/[name]-[hash].js",
				assetFileNames: "assets/[name]-[hash][extname]"
			}
		}
	}
}));