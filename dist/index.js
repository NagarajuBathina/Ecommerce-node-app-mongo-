"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const keys_1 = require("./keys");
const db_1 = __importDefault(require("./config/db"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: "*",
}));
async function startSerer() {
    try {
        await (0, db_1.default)();
        const port = keys_1.PORT;
        app.listen(keys_1.PORT, () => console.log(`Server running on port ${keys_1.PORT} 🚀`));
    }
    catch (err) {
        console.error("Server failed to start due to DB connection error", err);
        process.exit(1);
    }
}
startSerer();
