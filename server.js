{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import express from "express";\
const app = express();\
app.use(express.json());\
\
// === Simple auth (required by your Agent) ===\
const AUTH = process.env.MCP_AUTH_TOKEN || "";\
app.use((req, res, next) => \{\
  const header = req.headers.authorization || "";\
  if (!AUTH || header !== `Bearer $\{AUTH\}`) return res.sendStatus(401);\
  next();\
\});\
\
// === Advertise tools ===\
// You can change/extend these any time.\
app.get("/tools", (_req, res) => \{\
  res.json(\{\
    tools: [\
      \{\
        name: "echo",\
        description: "Echo back a message.",\
        input_schema: \{ type: "object", properties: \{ message: \{ type: "string" \} \}, required: ["message"] \}\
      \},\
      \{\
        name: "time.now",\
        description: "Get current server time.",\
        input_schema: \{ type: "object", properties: \{\} \}\
      \}\
    ]\
  \});\
\});\
\
// === Execute tools ===\
app.post("/execute", (req, res) => \{\
  const \{ tool, arguments: args = \{\} \} = req.body || \{\};\
  if (tool === "echo") return res.json(\{ content: \{ echoed: String(args.message || "") \} \});\
  if (tool === "time.now") return res.json(\{ content: \{ iso: new Date().toISOString() \} \});\
  return res.status(400).json(\{ error: "Unknown tool" \});\
\});\
\
// Health check\
app.get("/", (_req, res) => res.send("MCP tiny server OK"));\
app.listen(process.env.PORT || 3000, () => console.log("Tiny MCP on", process.env.PORT || 3000));\
}